# Script to update .env file with Gemini API key
$backendDir = ".\nodejs-ai-assistant"
$envPath = "$backendDir\.env"
$geminiKey = "AIzaSyBlFcBE7eHs6gX-wYbWIU5y5lwsrBGe4rU"

Write-Host "Updating .env file with Gemini API key..." -ForegroundColor Cyan

if (Test-Path $envPath) {
    $envContent = Get-Content $envPath -Raw
    
    if ($envContent -match "GEMINI_API_KEY=") {
        $envContent = $envContent -replace "GEMINI_API_KEY=.*", "GEMINI_API_KEY=$geminiKey"
    } else {
        $envContent = $envContent -replace "(STREAM_API_SECRET=.*)", "`$1`r`n`r`nGEMINI_API_KEY=$geminiKey"
    }
    
    Set-Content -Path $envPath -Value $envContent -NoNewline
    Write-Host "Updated GEMINI_API_KEY in .env file" -ForegroundColor Green
} else {
    Write-Host ".env file not found at $envPath" -ForegroundColor Red
    Write-Host "Please create it first with STREAM_API_KEY and STREAM_API_SECRET" -ForegroundColor Yellow
}

Write-Host "Done!" -ForegroundColor Green
