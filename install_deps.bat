@echo off
set NODE_PATH=D:\微信小程序\node.exe
set NPM_PATH=D:\微信小程序\node_modules\npm\bin\npm-cli.js

echo Installing Web dependencies...
cd /d "d:\人工智能工程实践\作业5\web"
"%NODE_PATH%" "%NPM_PATH%" install --registry=https://registry.npmmirror.com
if %errorlevel% neq 0 (
    echo Web install failed!
    pause
    exit /b 1
)
echo Web dependencies installed successfully!

echo Installing Admin dependencies...
cd /d "d:\人工智能工程实践\作业5\admin"
"%NODE_PATH%" "%NPM_PATH%" install --registry=https://registry.npmmirror.com
if %errorlevel% neq 0 (
    echo Admin install failed!
    pause
    exit /b 1
)
echo Admin dependencies installed successfully!

echo Installing Backend dependencies...
cd /d "d:\人工智能工程实践\作业5\backend"
"%NODE_PATH%" "%NPM_PATH%" install --registry=https://registry.npmmirror.com
if %errorlevel% neq 0 (
    echo Backend install failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!

echo All dependencies installed!
pause