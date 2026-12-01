param(
  [string]$WorktreePath = "C:\platica-apk-build",
  [string]$ApiUrl = "https://wallets.irissoftware.lat/api",
  # Client ID web de Google (público, no es secreto): el backend valida el ID token contra él.
  [string]$GoogleClientId = "146474475445-kel0gks55d5f2etm8avg7hi7mv8bvu1t.apps.googleusercontent.com",
  # Llave de firma propia, fuera del repo. Si se pierde, la app no se puede actualizar (hay que reinstalar).
  [string]$KeystoreProperties = "$env:USERPROFILE\.platica\keystore.properties",
  [string]$JavaHome = "$env:ProgramFiles\Android\Android Studio\jbr",
  [string]$AndroidSdk = "$env:LOCALAPPDATA\Android\Sdk"
)

$ErrorActionPreference = "Stop"
$repoRoot = (git rev-parse --show-toplevel).Trim()
if ($LASTEXITCODE -ne 0) { throw "Ejecuta este script dentro del repositorio platica-app." }
if (git status --porcelain) { throw "El repositorio debe estar limpio para que el APK corresponda exactamente a un commit." }
if (Test-Path $WorktreePath) { throw "La ruta temporal ya existe: $WorktreePath. Elimínala o usa -WorktreePath con otra ruta corta." }
if (-not (Test-Path "$JavaHome\bin\java.exe")) { throw "No se encontró un JDK compatible en $JavaHome." }
if (-not (Test-Path $AndroidSdk)) { throw "No se encontró Android SDK en $AndroidSdk." }
if (-not (Test-Path $KeystoreProperties)) { throw "No se encontró $KeystoreProperties (llave de firma). No se firma con la llave debug pública." }
$signing = ConvertFrom-StringData (Get-Content $KeystoreProperties -Raw)

$version = (Get-Content "$repoRoot\package.json" | ConvertFrom-Json).version
$artifactDirectory = "$repoRoot\artifacts"
$artifactPath = "$artifactDirectory\platica-v$version.apk"

$buildSucceeded = $false

try {
  git worktree add --detach $WorktreePath HEAD
  if ($LASTEXITCODE -ne 0) { throw "No se pudo crear el worktree temporal." }

  Push-Location $WorktreePath
  npm ci --include=dev
  if ($LASTEXITCODE -ne 0) { throw "npm ci falló." }

  $env:JAVA_HOME = $JavaHome
  $env:ANDROID_HOME = $AndroidSdk
  $env:ANDROID_SDK_ROOT = $AndroidSdk
  $env:NODE_ENV = "production"
  $env:EXPO_PUBLIC_API_URL = $ApiUrl
  $env:EXPO_PUBLIC_GOOGLE_CLIENT_ID = $GoogleClientId
  $env:Path = "$JavaHome\bin;$AndroidSdk\platform-tools;$env:Path"

  npx expo install --check --npm
  if ($LASTEXITCODE -ne 0) { throw "Las dependencias Expo no están alineadas." }
  npx tsc --noEmit
  if ($LASTEXITCODE -ne 0) { throw "TypeScript falló." }
  npx expo prebuild --platform android --clean --no-install
  if ($LASTEXITCODE -ne 0) { throw "Expo prebuild falló." }

  # El template de Expo limita Metaspace a 512m; con expo-notifications y datetimepicker Gradle se queda sin memoria.
  $gradleProps = "$WorktreePath\android\gradle.properties"
  (Get-Content $gradleProps) -replace '^org\.gradle\.jvmargs=.*', 'org.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m' | Set-Content $gradleProps -Encoding ascii

  Push-Location "$WorktreePath\android"
  # Firma con la llave propia sin tocar build.gradle (que prebuild regenera y firma con debug).
  .\gradlew.bat :app:assembleRelease --no-daemon --console=plain `
    "-Pandroid.injected.signing.store.file=$($signing.storeFile)" `
    "-Pandroid.injected.signing.store.password=$($signing.storePassword)" `
    "-Pandroid.injected.signing.key.alias=$($signing.keyAlias)" `
    "-Pandroid.injected.signing.key.password=$($signing.keyPassword)"
  if ($LASTEXITCODE -ne 0) { throw "Gradle assembleRelease falló." }
  Pop-Location

  New-Item -ItemType Directory -Path $artifactDirectory -Force | Out-Null
  Copy-Item "$WorktreePath\android\app\build\outputs\apk\release\app-release.apk" $artifactPath -Force
  $hash = Get-FileHash $artifactPath -Algorithm SHA256
  Write-Host "APK listo: $artifactPath"
  Write-Host "SHA256: $($hash.Hash)"
  $buildSucceeded = $true
}
finally {
  while ((Get-Location).Path.StartsWith($WorktreePath, [System.StringComparison]::OrdinalIgnoreCase)) { Pop-Location }
  if ($buildSucceeded) {
    git -c core.longpaths=true worktree remove --force $WorktreePath
    if ($LASTEXITCODE -ne 0) {
      Write-Warning "El APK se generó, pero no se pudo eliminar el worktree: $WorktreePath"
    }
  } elseif (Test-Path $WorktreePath) {
    Write-Warning "El build falló. Se conserva el worktree para diagnóstico: $WorktreePath"
  }
}
