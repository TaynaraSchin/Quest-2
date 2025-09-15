let botao = document.querySelector('button');
let inputs = Array.from(document.getElementsByTagName('input'));
let mensagem = document.querySelector('textarea');
let avisos = document.querySelectorAll('.aviso');

botao.addEventListener('click', () => {
    // Remove classes anteriores
    inputs.forEach((input) => {
        input.classList.remove('valido', 'invalido');
        input.nextElementSibling.classList.remove('valido', 'invalido');
    });
    mensagem.classList.remove('valido', 'invalido');
    mensagem.nextElementSibling.classList.remove('valido', 'invalido');

    // Valida inputs
    inputs.forEach((input) => {
        if (input.value.trim() === '') {
            input.classList.add('invalido');
            input.nextElementSibling.classList.add('invalido');
        } else {
            input.classList.add('valido');
        }
    });

    // Valida textarea
    if (mensagem.value.trim() === '') {
        mensagem.classList.add('invalido');
        mensagem.nextElementSibling.classList.add('invalido');
    } else {
        mensagem.classList.add('valido');
    }
});