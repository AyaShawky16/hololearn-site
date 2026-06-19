param([string]$InFile, [string]$OutFile, [int]$Rate = 0)
Add-Type -AssemblyName System.Speech
$text = [System.IO.File]::ReadAllText($InFile, [System.Text.Encoding]::UTF8)
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.Rate = $Rate
try { $s.SelectVoiceByHints([System.Speech.Synthesis.VoiceGender]::Female) } catch {}
$s.SetOutputToWaveFile($OutFile)
$s.Speak($text)
$s.Dispose()
