# Running with a Local Server (Optional)

While the game works perfectly by opening `index.html` directly in a browser, you can also run it on a local server.

## Option 1: Python (Recommended if installed)

### Python 3.x
```bash
cd C:\Users\legen\tictactoe-game
python -m http.server 8000
```

Then open: `http://localhost:8000` in your browser

### Python 2.x
```bash
cd C:\Users\legen\tictactoe-game
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000` in your browser

## Option 2: Node.js (if installed)

### Using http-server package
```bash
npm install -g http-server
cd C:\Users\legen\tictactoe-game
http-server
```

Then open the URL shown (usually `http://localhost:8080`)

### Using Node's built-in (Node 18+)
```bash
cd C:\Users\legen\tictactoe-game
node --run serve
```

## Option 3: Using VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Open the `tictactoe-game` folder
3. Right-click on `index.html` → "Open with Live Server"
4. Browser will open automatically with live reload

## Option 4: Using PowerShell Server

Create a simple server with PowerShell:

```powershell
cd C:\Users\legen\tictactoe-game

# Run this in PowerShell
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:8000/')
$listener.Start()
Write-Host "Server running at http://localhost:8000"

while ($true) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $path = if ($request.Url.LocalPath -eq '/') { 'index.html' } else { $request.Url.LocalPath.Trim('/') }
    
    if (Test-Path $path) {
        $response.StatusCode = 200
        $bytes = [System.IO.File]::ReadAllBytes($path)
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $response.StatusCode = 404
    }
    
    $response.OutputStream.Close()
}
```

## Why Use a Server?

Usually not necessary for this project, but server mode helps with:
- 🔒 Security testing
- 📱 Testing on other devices
- 🚀 Performance profiling
- 🔄 Hot reload during development

## Stopping the Server

Press `Ctrl+C` in the terminal/PowerShell window

---

**Most users:** Just open `index.html` directly in your browser! 🚀
