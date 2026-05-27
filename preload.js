const {contextBridge, ipcRenderer } = require('electron')

console.log('2. carregou o arquivo de preload')

contextBridge.exposeInMainWorld('electronAPI', {
    listarUsuarios: () => {
        console.log('3. Listar usuários PRELOAD')

        ipcRenderer.invoke('listar-usuarios')

    },
    pegarInfoSistema: function (){
        console.log('Entou no PRELOAD pegarInfoSistema');

        ipcRenderer.invoke('get-system-info')
    }
})