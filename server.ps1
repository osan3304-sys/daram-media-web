param(
  [int]$Port = 8090
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$Listener.Start()
Write-Host "DARAM MEDIA Web Server listening on http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".webp" = "image/webp"
  ".json" = "application/json; charset=utf-8"
  ".glb"  = "model/gltf-binary"
  ".gltf" = "model/gltf+json"
}

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $RequestLine = $Reader.ReadLine()
      while ($true) {
        $HeaderLine = $Reader.ReadLine()
        if ([string]::IsNullOrEmpty($HeaderLine)) { break }
      }

      if (-not [string]::IsNullOrEmpty($RequestLine)) {
        $Parts = $RequestLine.Split(" ")
        $RawPath = if ($Parts.Length -ge 2) { $Parts[1].Split("?")[0] } else { "/" }
        $DecodedPath = [System.Uri]::UnescapeDataString($RawPath.TrimStart("/"))
        if ([string]::IsNullOrWhiteSpace($DecodedPath)) { $DecodedPath = "index.html" }
        $FullPath = Join-Path $Root ($DecodedPath -replace "/", "\")

        if (Test-Path $FullPath -PathType Leaf) {
          $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
          $ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
          $Body = [System.IO.File]::ReadAllBytes($FullPath)
          $HeaderStr = "HTTP/1.1 200 OK`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderStr)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($Body, 0, $Body.Length)
        } else {
          $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $HeaderStr = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($NotFound.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderStr)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($NotFound, 0, $NotFound.Length)
        }
        $Stream.Flush()
      }
    } catch {
      # Ignore client disconnect / cancelled requests so server stays alive
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
