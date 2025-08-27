let div = document.querySelector('#div');

let message = (text,name) => {
    div.innerHTML = `<p>${text}</p> <span onclick="parentElement.remove()">x</span>`;
    div.classList = name
    setTimeout(() => {
        if(div.style.display = 'block'){
            div.style.display = 'block'
        } else{
            div.style.display = 'block'
        }
            
    }, 3000);
}
 