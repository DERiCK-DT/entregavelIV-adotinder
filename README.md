```bash
git clone https://github.com/DERiCK-DT/entregavelIV-adotinder.git

cd entregavelIV-adotinder

npm install
```

- troca o segredo do JWT_SECRET dentro do .env;

```bash
npx prisma migrate dev
npx prisma generate
```

**Se mexerem no `prisma/schema.prisma` depois, sempre que puxarem mudança do schema ou alterarem algo nele, rodam `npx prisma migrate dev` e `npx prisma generate`**

```bash
npm run dev
```

_depois abre o http://localhost:3000 cadastra um usuário novo em /login e ser feliz_
