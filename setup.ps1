# Setup script for Chat AI App
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Chat AI App - Setup Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Get the script directory
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $scriptDir "nodejs-ai-assistant"
$frontendDir = Join-Path $scriptDir "react-stream-ai-assistant"

# Function to prompt for API key
function Get-ApiKey {
    param(
        [string]$KeyName,
        [string]$Description
    )
    Write-Host "$Description" -ForegroundColor Yellow
    $key = Read-Host "Enter your $KeyName (or press Enter to skip)"
    return $key
}

# Check if backend .env exists
$backendEnvPath = Join-Path $backendDir ".env"
if (Test-Path $backendEnvPath) {
    Write-Host "Backend .env file already exists!" -ForegroundColor Green
    $overwrite = Read-Host "Do you want to overwrite it? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Skipping backend .env creation..." -ForegroundColor Yellow
    } else {
        Remove-Item $backendEnvPath
    }
}

# Create backend .env if it doesn't exist
if (-not (Test-Path $backendEnvPath)) {
    Write-Host ""
    Write-Host "Creating backend .env file..." -ForegroundColor Cyan
    Write-Host ""
    
    $streamApiKey = Get-ApiKey "STREAM_API_KEY" "Get from: https://getstream.io/dashboard"
    $streamApiSecret = Get-ApiKey "STREAM_API_SECRET" "Get from: https://getstream.io/dashboard"
    $openaiApiKey = Get-ApiKey "OPENAI_API_KEY" "Get from: https://platform.openai.com/api-keys"
    $tavilyApiKey = Get-ApiKey "TAVILY_API_KEY" "Get from: https://tavily.com"
    
    $backendEnvContent = @"
# GetStream credentials - Get these from https://getstream.io/dashboard
STREAM_API_KEY=$streamApiKey
STREAM_API_SECRET=$streamApiSecret

# OpenAI API key - Get from https://platform.openai.com/api-keys
OPENAI_API_KEY=$openaiApiKey

# Tavily API key - Get from https://tavily.com
TAVILY_API_KEY=$tavilyApiKey

# Server port (optional, defaults to 3000)
PORT=3000
"@
    
    Set-Content -Path $backendEnvPath -Value $backendEnvContent
    Write-Host "Backend .env file created!" -ForegroundColor Green
}

# Check if frontend .env exists
$frontendEnvPath = Join-Path $frontendDir ".env"
if (Test-Path $frontendEnvPath) {
    Write-Host "Frontend .env file already exists!" -ForegroundColor Green
    $overwrite = Read-Host "Do you want to overwrite it? (y/n)"
    if ($overwrite -ne "y") {
        Write-Host "Skipping frontend .env creation..." -ForegroundColor Yellow
    } else {
        Remove-Item $frontendEnvPath
    }
}

# Create frontend .env if it doesn't exist
if (-not (Test-Path $frontendEnvPath)) {
    Write-Host ""
    Write-Host "Creating frontend .env file..." -ForegroundColor Cyan
    Write-Host ""
    
    if ([string]::IsNullOrEmpty($streamApiKey)) {
        $streamApiKey = Get-ApiKey "STREAM_API_KEY" "Same as backend (Get from: https://getstream.io/dashboard)"
    }
    
    $frontendEnvContent = @"
# Stream Chat Configuration - Same API key as backend
VITE_STREAM_API_KEY=$streamApiKey

# Backend URL - Should match your backend server
VITE_BACKEND_URL=http://localhost:3000
"@
    
    Set-Content -Path $frontendEnvPath -Value $frontendEnvContent
    Write-Host "Frontend .env file created!" -ForegroundColor Green
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open a new terminal and run:" -ForegroundColor White
Write-Host "   cd '$backendDir'" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Open another terminal and run:" -ForegroundColor White
Write-Host "   cd '$frontendDir'" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Open http://localhost:8080 in your browser" -ForegroundColor White
Write-Host ""
Write-Host "Note: Make sure you have valid API keys in your .env files!" -ForegroundColor Yellow
Write-Host "      You can edit them manually at:" -ForegroundColor Yellow
Write-Host "      - $backendEnvPath" -ForegroundColor Gray
Write-Host "      - $frontendEnvPath" -ForegroundColor Gray
