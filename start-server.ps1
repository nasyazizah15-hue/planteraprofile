# Plantera House — PowerShell Local Server
# Run this if Node.js and Python are not available
# Usage: Right-click this file → Run with PowerShell

$port = 8080
$root = $PSScriptRoot

Write-Host ""
Write-Host "==========================================="
Write-Host "  Plantera House — Local Server"
Write-Host "==========================================="
Write-Host ""
Write-Host "  Serving: $root"
Write-Host "  URL:     http://localhost:$port"
Write-Host ""
Write-Host "  Press Ctrl+C to stop."
Write-Host ""

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css"
    ".js"   = "application/javascript"
    ".json" = "application/json"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".webp" = "image/webp"
    ".gif"  = "image/gif"
    ".ico"  = "image/x-icon"
    ".woff2"= "font/woff2"
    ".md"   = "text/plain"
}

Write-Host "[Server] Ready. Open your browser to http://localhost:$port"
Write-Host ""

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        # Determine file path
        $urlPath = $request.Url.LocalPath
        
        # SPA routing: map any non-file path to index.html
        $filePath = Join-Path $root ($urlPath.TrimStart('/').Replace('/', '\'))
        
        if (-not (Test-Path $filePath -PathType Leaf)) {
            # Check if it's a content/images file
            if ($urlPath -match '\.(json|svg|png|jpg|jpeg|webp|gif|css|js|ico|woff2|md)$') {
                $response.StatusCode = 404
                $response.Close()
                continue
            }
            # Serve index.html for all other routes (SPA fallback)
            $filePath = Join-Path $root "index.html"
        }

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $mime
            $response.ContentLength64 = $bytes.Length
            $response.Headers.Add("Cache-Control", "no-cache")
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            Write-Host "[200] $urlPath"
        } else {
            $response.StatusCode = 404
            Write-Host "[404] $urlPath"
        }

        $response.Close()
    } catch {
        # Ignore connection resets
    }
}
