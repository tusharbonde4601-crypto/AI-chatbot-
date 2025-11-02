# Script to update .env file with Gemini API key
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $scriptDir "nodejs-ai-assistant"
$envPath = Join-Path $backendDir ".env"

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Updating to Gemini API" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Your Gemini API key
$geminiKey = "AIzaSyBlFcBE7eHs6gX-wYbWIU5y5lwsrBGe4rU"

# Check if .env exists
if (Test-Path $envPath) {
    Write-Host "Found existing .env file" -ForegroundColor Green
    
    # Read the current .env file
    $envContent = Get-Content $envPath -Raw
    
    # Update or add GEMINI_API_KEY
    if ($envContent -match "GEMINI_API_KEY=") {
        $envContent = $envContent -replace "GEMINI_API_KEY=.*", "GEMINI_API_KEY=$geminiKey"
        Write-Host "Updated GEMINI_API_KEY" -ForegroundColor Green
    } else {
        # Add GEMINI_API_KEY after STREAM_API_SECRET
        $envContent = $envContent -replace "(STREAM_API_SECRET=.*)", "`$1`n`n# Google Gemini API key`nGEMINI_API_KEY=$geminiKey"
        Write-Host "Added GEMINI_API_KEY" -ForegroundColor Green
    }
    
    # Save the updated content
    Set-Content -Path $envPath -Value $envContent -NoNewline
    
} else {
    Write-Host ".env file not found. Creating new one..." -ForegroundColor Yellow
    
    # Prompt for required keys
    $streamKey = Read-Host "Enter your STREAM_API_KEY"
    $streamSecret = Read-Host "Enter your STREAM_API_SECRET"
    
    $envContent = @"
# GetStream credentials - Get these from https://getstream.io/dashboard
STREAM_API_KEY=$streamKey
STREAM_API_SECRET=$streamSecret

# Google Gemini API key
GEMINI_API_KEY=$geminiKey

# Tavily API key (optional for web search) - Get from https://tavily.com
TAVILY_API_KEY=

# Server port (optional, defaults to 3000)
PORT=3000
"@
    
    Set-Content -Path $envPath -Value $envContent
    Write-Host "Created new .env file with Gemini API key" -ForegroundColor Green
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "✓ Gemini API key configured!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Your Gemini API key has been set to:" -ForegroundColor Yellow
Write-Host "$geminiKey" -ForegroundColor Gray
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Make sure you have STREAM_API_KEY and STREAM_API_SECRET in .env" -ForegroundColor White
Write-Host "2. Restart the backend server:" -ForegroundColor White
Write-Host "   cd $backendDir" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
