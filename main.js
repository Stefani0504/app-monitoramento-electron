const {app, BrowserWindow, ipcMain} = require('electron');
const os = require('os')


function criarJanela () {

    const win = new BrowserWindow({
        width: 1200,
        height: 1200,
        webPreferences: {
            preload: __dirname + '/preload.js',
        }
 })

    win.loadFile('index.html');
    win.webContents.openDevTools();

}

app.whenReady().then(criarJanela); 

ipcMain.handle('listar-usuarios', function () {
    console.log('4.Listar usuários BACKEND')
})
ipcMain.handle('get-system-info', function (){
    console.log('Entou no IPC MAIN get-system-info');

    const totalMemoria = os.totalmem()
    const memoriaLivre = os.freemem()
    const memoriaUsada = totalMemoria - memoriaLivre
    const plataforma = os.platform()

    console.log({
        totalMemoria,
        memoriaLivre,
        memoriaUsada,
        plataforma
    })

})