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
  const filePath = path.join(__dirname, 'quemsomos', 'quemsomos.html');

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
  const filePath = path.join(__dirname, 'perguntas', 'perguntas.html');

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
  const filePath = path.join(__dirname, 'produtos', 'produtos.html');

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
  const filePath = path.join(__dirname, 'produtos', `produto${n}`, `prod${n}.html`);
     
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

function serveStatic(response, pathname) {
  const safePath = pathname.replace(/^\/+/, '');
  const filePath = path.join(__dirname, safePath);
  const ext = path.extname(filePath);

  const types = {
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };

  fs.readFile(filePath, (err, data) => {
    if (err) {
      return page404(response);
    }

    response.writeHead(200, {
      'Content-Type': types[ext] || 'application/octet-stream'
    });

    response.end(data);
  });
}

var callback = function(request, response){
  var parts = url.parse(request.url)

  const ext = path.extname(parts.pathname);
  if (ext) {
    return serveStatic(response, parts.pathname);
  }

  if(parts.pathname == "/"){
    index(response, request)
  }else if(parts.pathname == "/quemsomos"){
    quemsomos(response, request)
  }else if(parts.pathname == "/produtos"){
    produtos(response,request)
  }else if(parts.pathname == "/perguntas"){
    perguntas(response,request)
  } else if(parts.pathname.startsWith('/produtos/')) {
    produtosRouter(response, request, parts.pathname)
  } else{
    page404(response, request)
  }
}

var server = http.createServer(callback)
server.listen(3000)
console.log("Servidor iniciado em http://localhost:3000")