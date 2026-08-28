 const menu = document.querySelector('.cabecalho_menu')

function apareceMenu(){
    if (menu.style.display == 'block'){
        menu.style.display = 'none'
    }
    else{
        menu.style.display = 'block'
    }
}