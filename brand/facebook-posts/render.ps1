# Renders the Facebook post creatives and feed previews with headless Edge.
# Usage: powershell -File brand/facebook-posts/render.ps1 [-Only 1,3]
param([int[]]$Only = @(1, 2, 3, 4, 5, 6, 7))
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$dir = $PSScriptRoot
$uri = ([System.Uri]$dir).AbsoluteUri
Add-Type -AssemblyName System.Drawing

function Invoke-Shot($url, $w, $h, $scale, $file) {
  if (Test-Path $file) { Remove-Item $file }
  & $edge --headless=new --disable-gpu --hide-scrollbars "--force-device-scale-factor=$scale" "--window-size=$w,$h" `
    --virtual-time-budget=9000 --allow-file-access-from-files "--screenshot=$file" $url 2>$null | Out-Null
  for ($i = 0; $i -lt 40 -and -not (Test-Path $file); $i++) { Start-Sleep -Milliseconds 250 }
}

# Crop away trailing rows that match the page background (feed previews have variable height).
function Optimize-Crop($file) {
  $bmp = [System.Drawing.Bitmap]::FromFile($file)
  $bg = $bmp.GetPixel(2, $bmp.Height - 2)
  $y = $bmp.Height - 1
  while ($y -gt 0) {
    $c = $bmp.GetPixel([int]($bmp.Width / 2), $y)
    if ($c.ToArgb() -ne $bg.ToArgb()) { break }
    $y--
  }
  $h = [Math]::Min($bmp.Height, $y + 40)
  $out = $bmp.Clone((New-Object System.Drawing.Rectangle 0, 0, $bmp.Width, $h), $bmp.PixelFormat)
  $bmp.Dispose()
  $out.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  $out.Dispose()
}

foreach ($p in $Only) {
  $size = if ($p -in (@(3, 6, 7) + (8..15))) { @(1080, 1350) } else { @(1280, 720) }
  Invoke-Shot "$uri/creative.html?p=$p" $size[0] $size[1] 1 "$dir\post-$p.png"
  if ($p -le 7) {  # mockup.html only has feed previews for posts 1-7
    Invoke-Shot "$uri/mockup.html?p=$p" 560 1700 2 "$dir\preview-post-$p.png"
    Optimize-Crop "$dir\preview-post-$p.png"
  }
  Write-Output "post $p rendered"
}
