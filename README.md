# Sensores Aula 1 — Câmera + Localização

Aplicativo React Native com Expo que demonstra recursos de hardware solicitados na atividade:

- localização atual com `expo-location`;
- foto com `expo-camera`;
- coordenadas e endereço sobrepostos à foto;
- solicitação de permissões em tempo de execução;
- tratamento de GPS/localização desativado e permissões negadas;
- arquitetura de pastas por telas.

## Estrutura

```text
sensores-aula-1/
├── App.js
├── app.json
├── index.js
├── package.json
└── src/
    └── screens/
        ├── home/
        │   └── index.jsx
        ├── PosicaoGPS/
        │   └── index.jsx
        ├── FotoLocal/
        │   └── index.jsx
        └── RedesWifi/
            └── index.jsx
```

## Executar

Dentro da pasta do projeto:

```bash
npm install
npx expo start
```

Para testar os recursos de câmera e GPS, use um celular físico com Expo Go ou um build de desenvolvimento compatível. O navegador não reproduz os recursos nativos da mesma forma.

## Fluxo da atividade

1. Abra **Foto + localização**.
2. O aplicativo solicita permissão da câmera.
3. O aplicativo solicita permissão da localização.
4. O aplicativo verifica se o serviço de localização está ativo.
5. A câmera traseira é exibida.
6. Toque em **Tirar foto**.
7. A foto capturada aparece com latitude, longitude e endereço sobrepostos.
8. **Tirar outra foto** retorna para a câmera.

A sobreposição é visual e não é persistida em banco de dados, conforme o escopo da atividade.
