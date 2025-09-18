import { Chess } from './chess.js';

var chess = new Chess();

//Varibles globales para el pgn
var moveCount = 0;
var moveNumber = 1; //N'umero de jugada
var moveTxt = "";

var txtBlancas = document.getElementById('txtBlancas');
txtBlancas.innerHTML = '<tr><th></th><th>Blancas</th></tr>';

var txtNegras = document.getElementById('txtNegras');
txtNegras.innerHTML = '<tr><th>Negras</th></tr>';

function onDragStart (source, piece, position, orientation){
    //only pickup piece for the side to move
    if ((chess.turn() === 'w' && piece.search(/^b/) !== -1) ||
        (chess.turn() === 'b' && piece.search(/^w/) !== -1)) {
        return false
    };

};

function procesadorPNG (){
    if (moveCount % 2 == 0) {
        txtBlancas.innerHTML += '<tr><td>'+ moveNumber + "." +'</td><td>'+ traducirEsp(chess.history()[moveCount]) +'</td></tr>';
        moveNumber++;
    } else {
        txtNegras.innerHTML += '<td>'+ traducirEsp(chess.history()[moveCount]) +'</td></tr>';
    };

    moveCount++;
};

// Cambiar a español
function traducirEsp (txt){
    return txt.replace('N','C').replaceAll('R','T').replaceAll('B','A').replaceAll('Q','D').replaceAll('K','R');
};

function onDrop (source, target, piece, oldPos, newPos, position){
    var move = chess.move({
        from: source,
        to: target,
        promotion: 'q'
    });

    //ilegal move
    if (move === null) {return 'snapback'};

    //Realizar movimiento de torre para enroque
    var moveString = source + target + piece;
    if (moveString == "e1g1wK"){
        board.move('h1-f1');
    };

    if (moveString == "e1c1wK"){
        board.move('a1-d1');
    };

    if (moveString == "e8g8bK"){
        board.move('h8-f8');
    };

    if (moveString == "e8c8bK"){
        board.move('a8-d8');
    };
    
    procesadorPNG()

    //Repetir el movimiento para que coja el fen actual
    board.move(source+'-'+target, false);

    //Escribir en el json local
    var obj = {"pos":board.fen()};
    localStorage.setItem('position', JSON.stringify(obj));
}

var config = {
    position: 'start', // posici'on inicial
    orientation: 'white', // orientaci'on del tablero
    showNotation: true, //muestra los n'umeros y letras al borde del tablero
    draggable: true, //permite mover las piezas
    dropOffBoard: 'snapback', // por defecto. Use 'trash' para borrar cuando arrastre fuera
    onDrop: onDrop,
    onDragStart: onDragStart,
};

var board = Chessboard('myBoard', config);

function mover (){
    var move = chess.move({
        from: 'a2',
        to: 'a4',
        promotion: 'q'
    })
    board.move('a2-a4')
};

function setPosition (){
    let position = JSON.parse(localStorage.getItem('position'));

    board2.position(position.pos);
}

function customPosition(){
    board.position("r2qk2r/ppp2ppp/2n2n2/2bppb2/N1BPPB2/5N2/PPP2PPP/R2QK2R");
    board2.position("r2qk2r/ppp2ppp/2n2n2/2bppb2/N1BPPB2/5N2/PPP2PPP/R2QK2R");

}

$('#button').on('click', customPosition);


var config2 = {
    position: 'start', // posici'on inicial
    orientation: 'white', // orientaci'on del tablero
    showNotation: true, //muestra los n'umeros y letras al borde del tablero
    draggable: false, //permite mover las piezas
    moveSpeed: 'slow',
};

var board2 = Chessboard('myBoard2', config2);


// Empezar referencia en pos inicial
    var objInicial = {"pos":""};
    localStorage.setItem('position', JSON.stringify(objInicial));

setInterval (setPosition,1000);