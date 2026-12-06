# muriloreis93.github.io

Portfólio pessoal de **Murilo Reis**, estudante de Engenharia de Software.
No ar em **[muriloreis93.github.io](https://muriloreis93.github.io)**.

Site estático feito com HTML, CSS e JavaScript puros, sem framework e sem etapa de build: o GitHub Pages publica os arquivos do jeito que estão.

## Estrutura

```
index.html            página principal (hero, projetos, sobre, stack, contato)
projetos/grana.html   case do projeto Grana
css/style.css         estilos, temas claro/escuro e responsivo
js/main.js            interações: crachá com física, céu estrelado, idioma PT/EN,
                      tema, demo da lista de tarefas, formulário de contato
img/                  fotos, ícones e imagem de prévia (og.png)
fonts/                fonte Inter (só os caracteres latinos)
```

## Recursos

- Crachá arrastável que balança e estica (física de mola feita à mão, sem biblioteca)
- Tema claro e escuro e versão em inglês, salvos no navegador
- Prévia do link para LinkedIn e WhatsApp (Open Graph)
- Formulário de contato que envia pelo [FormSubmit](https://formsubmit.co)
- Respeita a configuração de "reduzir movimento" do sistema

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python -m http.server 8000
```

## Créditos

Ícones de tecnologia: [skill-icons](https://github.com/tandpfun/skill-icons) (licença MIT). Fonte: [Inter](https://rsms.me/inter/) (SIL Open Font License).
