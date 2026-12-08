param(
    [Parameter(Mandatory = $true)][string]$Source,
    [Parameter(Mandatory = $true)][string]$PdfOutput,
    [Parameter(Mandatory = $true)][string]$TextOutput
)

$ErrorActionPreference = 'Stop'
$powerpoint = $null
$presentation = $null

try {
    $powerpoint = New-Object -ComObject PowerPoint.Application
    $powerpoint.WindowState = 2
    $presentation = $powerpoint.Presentations.Open($Source, $true, $false, $false)

    $output = [System.Collections.Generic.List[string]]::new()
    foreach ($slide in $presentation.Slides) {
        $lines = [System.Collections.Generic.List[string]]::new()
        $lines.Add("## 第 $($slide.SlideIndex) 页")
        foreach ($shape in $slide.Shapes) {
            if ($shape.HasTextFrame -eq -1 -and $shape.TextFrame.HasText -eq -1) {
                $text = [string]$shape.TextFrame.TextRange.Text
                if (-not [string]::IsNullOrWhiteSpace($text)) {
                    $lines.Add($text.Trim())
                }
            }
        }
        if ($lines.Count -gt 1) {
            $output.Add(($lines -join "`n`n"))
        }
    }

    $pdfDirectory = Split-Path -Parent $PdfOutput
    $textDirectory = Split-Path -Parent $TextOutput
    New-Item -ItemType Directory -Force -Path $pdfDirectory | Out-Null
    New-Item -ItemType Directory -Force -Path $textDirectory | Out-Null
    $presentation.SaveAs($PdfOutput, 32)
    Set-Content -LiteralPath $TextOutput -Value ($output -join "`n`n") -Encoding utf8
}
finally {
    if ($null -ne $presentation) {
        $presentation.Close()
    }
    if ($null -ne $powerpoint) {
        $powerpoint.Quit()
    }
}
