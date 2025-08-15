# GS Bronze - Sistema de Agendamento

## Estrutura
- `public/`: Frontend (HTML, CSS, JS)
- `server.js`: Backend Node.js + Twilio

## Como usar localmente

1. Instale dependências:
```
npm install
```

2. Crie `.env` a partir de `.env.example` e configure suas credenciais Twilio.

3. Inicie o servidor:
```
npm start
```

4. Acesse `http://localhost:3000` para testar.

## Deploy na Vercel

1. Faça login na Vercel:
```
vercel login
```

2. Inicie o deploy:
```
vercel
```

3. Configure as variáveis de ambiente no painel da Vercel usando os valores do `.env`.

4. O site ficará online com o botão de agendamento funcionando via WhatsApp.