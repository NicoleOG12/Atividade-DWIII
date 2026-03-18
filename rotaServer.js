//
var http = require('http')
var url = require('url')
const fs = require('fs');
const path = require('path');
function page404(response, request) {
  const filePath = path.join(__dirname, '404.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}

function quemsomos(response, request) {
  const filePath = path.join(__dirname, 'quemsomos.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}


function perguntas(response, request) {
  const filePath = path.join(__dirname, 'perguntas.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}


function produtos(response, request) {
  const filePath = path.join(__dirname, 'produtos.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}


function index(response, request) {
  const filePath = path.join(__dirname, 'index.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}


function produtosRouter(response, request, pathname){
     const n = pathname.split('/')[2];
     if(!n){
        response.writeHead(302, { Location: '/produtos' }); 
    return response.end();
     }
     const filePath = path.join(__dirname, `prod${n}.html`);
     
      fs.readFile(filePath, (err, data) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain' });
      response.end('Erro interno do servidor');
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    response.end(data);
  });
}

var callback = function(request, response){
     var parts = url.parse(request.url)

    
    if(parts.path == "/"){
        index(response, request)
    }else if(parts.path == "/quemsomos"){
        quemsomos(response, request)
    }else if(parts.path == "/produtos"){
        produtos(response,request)
    }else if(parts.path == "/perguntas"){
        perguntas(response,request)
    } else if(parts.pathname.startsWith('/produtos/')) {
        produtosRouter(response, request, parts.pathname)
    }  else{
        page404(response, request) }

}
var server = http.createServer(callback)
server.listen(3000)
console.log("Servidor iniciado em http://localhost:3000")