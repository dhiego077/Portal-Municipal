# Portal Municipal

Portal institucional demonstrativo com painel administrativo sem necessidade de editar código.

## Estrutura inicial
- `index.html`: portal público.
- `admin/index.html`: painel de administração.
- `js/firebase.js`: configuração do Firebase.
- `js/portal.js`: leitura e exibição do conteúdo.
- `js/admin.js`: login e gerenciamento de notícias e identidade.

## Configuração
1. Crie um projeto Firebase e um app Web.
2. Ative Authentication com e-mail/senha, Firestore e Storage.
3. Preencha os dados do app em `js/firebase.js`.
4. Crie o usuário administrador em Authentication.
5. Publique as regras de `firestore.rules` e `storage.rules`.
6. Publique o repositório no GitHub Pages.

O identificador inicial é `demo-prefeitura`. Cada instalação deve receber seu próprio identificador e regras de acesso.

## Segurança e escopo
Este é um protótipo. As regras incluídas são permissivas para facilitar o primeiro teste e NÃO devem ser usadas em produção sem restringir administradores por UID/perfil e município. Não inclua segredos de servidor no código do navegador. Conteúdo de exemplo é fictício; o projeto não garante, por si só, conformidade legal de Portal da Transparência, e-SIC ou Diário Oficial.
