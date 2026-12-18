# Manual técnico — Loja na Esquina

Este manual documenta a estrutura, os ecrãs, os componentes, os dados e as configurações atuais da aplicação. É um documento separado do [README.md](./README.md); o README não foi alterado para esta documentação.

> Este manual inclui uma cópia integral e atualizada dos ficheiros de código e configuração da aplicação na secção “Código-fonte completo”. Deve ser regenerada após alterações aos ficheiros anexados.

## 1. O que a aplicação faz

A aplicação permite:

- Consultar vendas acumuladas, produtos e artigos com stock baixo.
- Cadastrar produtos com preço e stock inicial.
- Registar vendas, diminuindo o stock disponível.
- Registar compras, aumentando o stock.
- Consultar o histórico de vendas e compras.
- Consultar totais e indicadores do negócio.
- Alternar entre aparência escura e clara, guardando a escolha neste dispositivo.

Os dados são locais. Não existe backend, conta de utilizador, sincronização entre dispositivos ou integração com pagamentos.

## 2. Requisitos e execução — passo a passo

### Requisitos

- Node.js e npm instalados.
- Expo Go para testar num dispositivo, ou um emulador Android/iOS.
- Ligação de rede entre o dispositivo e o computador ao usar Expo Go.

### Preparar o projeto

1. Abra um terminal na pasta raiz do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o Expo:

   ```bash
   npm start
   ```

4. Para abrir a aplicação, leia o QR code com Expo Go ou selecione um destino disponível no terminal do Expo.

Comandos alternativos:

```bash
npm run android
npm run ios
npm run web
```

`npm run android` e `npm run ios` iniciam o servidor para um dispositivo/emulador compatível; não substituem a configuração do SDK nativo do computador. Para experimentar primeiro sem criar uma build nativa, use Expo Go.

### Verificações de desenvolvimento

```bash
npm run lint
npx expo export --platform android
npx expo export --platform web
```

O projeto é JavaScript e não tem `tsconfig.json`; por isso não existe uma verificação TypeScript configurada.

## 3. Estrutura dos ficheiros

```text
src/
  app/
    _layout.js              Stack principal e providers
    history.js              Ecrã de Histórico
    reports.js              Ecrã de Relatórios
    tabs/
      _layout.js            Barra de separadores
      index.js              Rota do Painel
      products.js           Rota de Produtos
      sales.js              Rota de Vendas
      purchase.js           Rota de Compras
      more.js               Rota Mais e configuração de aparência
  components/
    CardMetrica.js          Cartão reutilizável de indicador
    TransactionForm.js      Formulário de venda/compra
  context/
    AppDataContext.js       Dados, regras e persistência
    theme-context.js        Temas claro/escuro e persistência
  screens/
    homescreen.js           Conteúdo do Painel
    formprodutoscreen.js    Formulário de produto
  services/
    mockData.js             Dados iniciais e cálculo do resumo
```

Os ficheiros dentro de `src/app/` são rotas do Expo Router. Componentes e lógica partilhada ficam fora de `src/app/` para não serem interpretados como ecrãs.

## 4. Configuração da aplicação

### `package.json`

Configuração atual:

```json
{
  "name": "loja_na_esquina",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ui": "~58.0.29",
    "@react-native-async-storage/async-storage": "2.2.0",
    "autoskills": "^0.4.1",
    "expo": "~58.0.26",
    "expo-constants": "~58.0.16",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.32",
    "expo-status-bar": "~58.0.5",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-native": "0.88.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.30.1",
    "react-native-web": "^0.21.4"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true,
  "devDependencies": {
    "eslint": "^9.0.0",
    "eslint-config-expo": "~58.0.4"
  }
}
```

- `main` inicia o Expo Router. Não o substitua por `App.js` ou `index.js` sem migrar a navegação.
- `@expo/ui` fornece o `Switch` universal usado na configuração de aparência.
- `@react-native-async-storage/async-storage` guarda dados e tema no dispositivo.
- As versões atuais do Expo, React e React Native estão no próprio `package.json`; use `npx expo install <pacote>` ao adicionar dependências Expo para manter compatibilidade com o SDK.

`App.js` e `index.js` são ficheiros de scaffold antigo. A entrada configurada no pacote é `expo-router/entry`; os ecrãs ativos são descobertos em `src/app/`.

### `app.json`

Configuração atual:

```json
{
  "expo": {
    "name": "loja_na_esquina",
    "slug": "loja_na_esquina",
    "version": "1.0.0",
    "scheme": "loja_na_esquina",
    "orientation": "portrait",
    "userInterfaceStyle": "light",
    "icon": "./assets/icon.png",
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

O tema desenhado pela aplicação é controlado pelo `AppThemeProvider`; a definição `userInterfaceStyle` do Expo não substitui essa lógica. Os ícones e o favicon também estão apontados neste ficheiro.

### ESLint

`eslint.config.js` estende a configuração flat do Expo e ignora a pasta `dist/`. O comando habitual é:

```bash
npm run lint
```

## 5. Navegação e ecrãs

### Mapa de rotas

| Ecrã | Ficheiro | Caminho |
| --- | --- | --- |
| Painel | [src/app/tabs/index.js](./src/app/tabs/index.js) | `/tabs` |
| Produtos | [src/app/tabs/products.js](./src/app/tabs/products.js) | `/tabs/products` |
| Vendas | [src/app/tabs/sales.js](./src/app/tabs/sales.js) | `/tabs/sales` |
| Compras | [src/app/tabs/purchase.js](./src/app/tabs/purchase.js) | `/tabs/purchase` |
| Mais | [src/app/tabs/more.js](./src/app/tabs/more.js) | `/tabs/more` |
| Histórico | [src/app/history.js](./src/app/history.js) | `/history` |
| Relatórios | [src/app/reports.js](./src/app/reports.js) | `/reports` |

O separador Mais abre as duas rotas que ficam fora da barra:

```js
router.push('/history');
router.push('/reports');
```

Histórico e Relatórios são rotas do Stack principal, não separadores ocultos. Não as mova para `src/app/tabs/` nem configure `href: null` para as esconder: essa configuração já fez estas ligações voltarem ao Painel. O cabeçalho dessas rotas disponibiliza a ação de voltar.

### Stack principal — `src/app/_layout.js`

O layout raiz carrega tema e dados antes de apresentar os ecrãs:

```jsx
function RootLayout() {
  return (
    <AppThemeProvider>
      <RootContent />
    </AppThemeProvider>
  );
}

function RootContent() {
  const { colors, isDark } = useTheme();
  return (
    <>
      <StatusBar
        style={isDark ? 'light' : 'dark'}
        backgroundColor={colors.background}
      />
      <AppDataProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="tabs" options={{ headerShown: false }} />
          <Stack.Screen
            name="history"
            options={{
              headerShown: true,
              title: '',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
            }}
          />
          <Stack.Screen
            name="reports"
            options={{
              headerShown: true,
              title: '',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
            }}
          />
        </Stack>
      </AppDataProvider>
    </>
  );
}
```

### Barra de separadores — `src/app/tabs/_layout.js`

As rotas que aparecem na barra são registadas pelo nome do ficheiro:

```jsx
<Tabs>
  <Tabs.Screen name="index" options={{ title: 'Painel', tabBarLabel: 'Painel' }} />
  <Tabs.Screen name="products" options={{ title: 'Produtos', tabBarLabel: 'Stock' }} />
  <Tabs.Screen name="sales" options={{ title: 'Vendas', tabBarLabel: 'Vender' }} />
  <Tabs.Screen name="purchase" options={{ title: 'Compras', tabBarLabel: 'Comprar' }} />
  <Tabs.Screen name="more" options={{ title: 'Mais', tabBarLabel: 'Mais' }} />
</Tabs>
```

O layout também lê os insets seguros do dispositivo e aplica cores do tema à barra. Ao adicionar um separador, crie o respetivo ficheiro em `src/app/tabs/` e adicione um `<Tabs.Screen name="nome-do-ficheiro" ... />`.

### Painel — `src/app/tabs/index.js` e `src/screens/homescreen.js`

O ficheiro `index.js` liga os dados do contexto ao componente:

```jsx
export default function DashboardRoute() {
  const { data } = useAppData();
  return <HomeScreen produtos={data.produtos} vendas={data.vendas} />;
}
```

O `HomeScreen` recebe produtos e vendas, calcula os indicadores, mostra vendas acumuladas, contagem de produtos, artigos abaixo de 10 unidades e atalhos:

```js
const { totalVendido, totalProdutos, estoqueBaixo } =
  calcularResumo(vendas, produtos);
const produtosBaixos = produtos.filter((product) => product.estoque < 10);

// Destinos usados pelos atalhos:
onPress={() => router.push('/tabs/sales')}
onPress={() => router.push('/tabs/purchase')}
```

Os itens de reposição mostram nome, preço unitário e quantidade. O total de vendas usa os movimentos guardados, incluindo as vendas de demonstração iniciais.

### Produtos — `src/app/tabs/products.js`

O ecrã usa `FlatList` para apresentar o catálogo e abre o formulário no cabeçalho da lista:

```jsx
const { data, addProduct } = useAppData();
const [showForm, setShowForm] = useState(false);

<FlatList
  data={data.produtos}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={
    <>
      <TouchableOpacity onPress={() => setShowForm((visible) => !visible)}>
        <Text>{showForm ? 'Fechar formulário' : '+ Novo produto'}</Text>
      </TouchableOpacity>
      {showForm && <FormProdutoScreen onAdicionarProduto={addProduct} />}
    </>
  }
  renderItem={({ item }) => (
    <View>
      <Text>{item.nome}</Text>
      <Text>{item.preco} FCFA · {item.estoque} un.</Text>
    </View>
  )}
/>;
```

O código real estiliza os produtos como cartões; os produtos com stock inferior a 10 são destacados. O estado vazio aparece quando a lista não tem produtos.

### Formulário de produto — `src/screens/formprodutoscreen.js`

API do componente:

```jsx
<FormProdutoScreen onAdicionarProduto={addProduct} />
```

Campos: nome, preço de venda e quantidade inicial. A validação atual exige:

```js
const precoNumerico = Number(preco.replace(',', '.'));
const estoqueNumerico = Number(estoque);

if (!nome.trim() || !preco.trim() || !estoque.trim()) {
  Alert.alert('Erro', 'Preencha o nome, o preço e a quantidade em stock.');
  return;
}
if (!Number.isFinite(precoNumerico) || precoNumerico <= 0) {
  Alert.alert('Erro', 'O preço deve ser maior que zero.');
  return;
}
if (!Number.isInteger(estoqueNumerico) || estoqueNumerico < 0) {
  Alert.alert('Erro', 'A quantidade em stock deve ser um número inteiro igual ou maior que zero.');
  return;
}

await onAdicionarProduto({
  nome: nome.trim(),
  preco: precoNumerico,
  estoque: estoqueNumerico,
});
```

O código do ecrã preserva o formulário até a gravação ter sucesso, apresenta o estado de gravação e mostra uma mensagem se a operação falhar.

### Vendas e Compras — rotas e `TransactionForm`

As rotas são pequenas adaptações que passam produtos e a ação correspondente:

```jsx
// src/app/tabs/sales.js
export default function SalesRoute() {
  const { data, registerSale } = useAppData();
  return <TransactionForm type="sale" products={data.produtos} onSubmit={registerSale} />;
}

// src/app/tabs/purchase.js
export default function PurchasesRoute() {
  const { data, registerPurchase } = useAppData();
  return <TransactionForm type="purchase" products={data.produtos} onSubmit={registerPurchase} />;
}
```

Contrato do formulário:

```jsx
<TransactionForm
  type="sale" // ou "purchase"
  products={data.produtos}
  onSubmit={registerSale} // ou registerPurchase
/>
```

- **Venda:** só oferece produtos com stock maior que zero; pede quantidade inteira positiva; calcula o total com o preço de venda.
- **Compra:** permite selecionar produtos mesmo sem stock; pede quantidade e custo unitário maior que zero.
- Ambos mostram o total estimado, bloqueiam gravações repetidas enquanto guardam e apresentam erro em caso de falha.
- O formulário limpa quantidade/custo e mostra sucesso apenas quando `onSubmit` termina com êxito.

### Mais e Aparência — `src/app/tabs/more.js`

O ecrã contém cartões de navegação para Histórico e Relatórios e um `Switch` do `@expo/ui`:

```jsx
<MenuCard title="Histórico" onPress={() => router.push('/history')} />
<MenuCard title="Relatórios" onPress={() => router.push('/reports')} />

<Host matchContents>
  <Switch
    label="Modo escuro"
    value={isDark}
    onValueChange={handleThemeChange}
    disabled={isSavingTheme}
  />
</Host>
```

A função `handleThemeChange` chama `setThemeMode('dark' | 'light')`, desativa o controlo enquanto a preferência é guardada e apresenta erros de persistência no ecrã.

### Histórico — `src/app/history.js`

O ecrã combina vendas e compras num único conjunto, ordenado da mais recente para a mais antiga:

```js
const entries = [
  ...data.vendas.map((sale) => ({ ...sale, tipo: 'Venda' })),
  ...data.compras.map((purchase) => ({ ...purchase, tipo: 'Compra' })),
].sort((a, b) => Date.parse(b.data) - Date.parse(a.data));
```

Uma `FlatList` apresenta tipo, data, produto, quantidade, valor unitário e total. A mensagem vazia explica que os movimentos registados aparecerão ali.

### Relatórios — `src/app/reports.js`

Os indicadores são derivados dos dados locais:

```js
const totalVendas = data.vendas.reduce((sum, sale) => sum + sale.total, 0);
const totalCompras = data.compras.reduce((sum, purchase) => sum + purchase.total, 0);
const totalUnidades = data.produtos.reduce((sum, product) => sum + product.estoque, 0);
const valorPotencialStock = data.produtos.reduce(
  (sum, product) => sum + product.preco * product.estoque,
  0
);
const stockBaixo = data.produtos.filter((product) => product.estoque < 10).length;
```

O valor potencial do stock usa preços de venda atuais e não é lucro. Os indicadores visuais são apresentados por `CardMetrica`.

## 6. Componentes reutilizáveis

### `CardMetrica` — `src/components/CardMetrica.js`

```jsx
export function CardMetrica({ titulo, valor, cor }) {
  const { colors } = useTheme();
  const valueColor = cor ?? colors.primary;
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
      <Text>{titulo}</Text>
      <Text style={{ color: valueColor }} numberOfLines={1} adjustsFontSizeToFit>
        {valor}
      </Text>
    </View>
  );
}
```

As propriedades são `titulo`, `valor` e `cor` (opcional). A cor do valor usa a primária do tema por omissão.

### `TransactionForm` — `src/components/TransactionForm.js`

O componente partilhado é parametrizado pelo tipo:

```js
const isPurchase = type === 'purchase';
const availableProducts = isPurchase
  ? products
  : products.filter((product) => product.estoque > 0);
```

Na submissão, os dados enviados seguem estes formatos:

```js
// Venda
{ productId: selectedProduct.id, quantity: quantityNumber }

// Compra
{
  productId: selectedProduct.id,
  quantity: quantityNumber,
  unitCost: unitCostNumber
}
```

As regras finais também são revalidadas no contexto de dados; a validação do formulário, por si só, não é a única proteção.

### Elementos internos do Painel e Mais

- `QuickAction` e `LowStockItem`, em `src/screens/homescreen.js`, são componentes locais do Painel.
- `MenuCard`, em `src/app/tabs/more.js`, é o cartão de navegação de Mais.
- Estes componentes não são rotas nem precisam de registo em `_layout.js`.

Exemplo do padrão usado pelo `QuickAction` (ação acessível, estilos por estado e cores do tema):

```jsx
function QuickAction({ title, hint, colors, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: colors.raised, borderColor: colors.primary },
        pressed && styles.actionPressed,
      ]}
    >
      <Text style={{ color: colors.text }}>{title}</Text>
      <Text style={{ color: colors.secondaryText }}>{hint}</Text>
    </Pressable>
  );
}
```

O `LowStockItem` recebe o produto e as cores para mostrar nome, preço e quantidade; o `MenuCard` segue o mesmo padrão de `Pressable` e recebe `title`, `description`, `colors` e `onPress`. Os dois componentes completos estão nos ficheiros indicados acima.

Forma resumida dos outros dois componentes locais:

```jsx
function LowStockItem({ product, colors }) {
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
      <Text style={{ color: colors.text }}>{product.nome}</Text>
      <Text style={{ color: colors.muted }}>{product.estoque} un.</Text>
    </View>
  );
}

function MenuCard({ title, description, colors, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
    >
      <Text style={{ color: colors.text }}>{title}</Text>
      <Text style={{ color: colors.secondaryText }}>{description}</Text>
    </Pressable>
  );
}
```

## 7. Dados, regras e persistência

### Modelo guardado

O estado persistido em `@nhafin/app-data-v1` tem versão e três listas:

```js
{
  version: 1,
  produtos: [
    { id: 'id', nome: 'Produto', preco: 10, estoque: 4 }
  ],
  vendas: [
    {
      id: 'id',
      data: '2026-11-24T12:00:00.000Z',
      produtoId: 'id',
      produtoNome: 'Produto',
      quantidade: 1,
      precoUnitario: 10,
      qtdItens: 1,
      total: 10
    }
  ],
  compras: [
    {
      id: 'id',
      data: '2026-11-24T12:00:00.000Z',
      produtoId: 'id',
      produtoNome: 'Produto',
      quantidade: 2,
      custoUnitario: 8,
      total: 16
    }
  ]
}
```

### Contexto `AppDataContext`

O provider em [src/context/AppDataContext.js](./src/context/AppDataContext.js) carrega e valida os dados ao arrancar. Se a leitura falhar ou o JSON estiver inválido, mostra erro com opção para tentar novamente; não substitui silenciosamente dados inválidos.

Componentes leem e alteram os dados com o hook:

```js
const { data, addProduct, registerSale, registerPurchase } = useAppData();
```

O provider serializa gravações com uma fila e só atualiza a interface após a escrita local:

```js
const commit = useCallback((update) => {
  const operation = writeQueue.current.then(async () => {
    if (!dataRef.current) {
      throw new Error('Os dados ainda não estão disponíveis. Tente novamente.');
    }
    const nextData = update(dataRef.current);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    dataRef.current = nextData;
    setData(nextData);
  });

  writeQueue.current = operation.then(() => undefined, () => undefined);
  return operation;
}, []);
```

As operações garantem:

1. **`addProduct`** cria ID, remove espaços do nome e acrescenta produto.
2. **`registerSale`** valida quantidade, confirma existência do produto e stock suficiente, regista total/data e diminui stock.
3. **`registerPurchase`** valida quantidade/custo, confirma produto, regista compra e aumenta stock.
4. Cada alteração é escrita no AsyncStorage antes de atualizar o estado apresentado.
5. Uma fila de escrita serializa operações para evitar que gravações próximas sobrescrevam alterações umas das outras.

Regras principais:

```js
Number.isInteger(quantity) && quantity > 0
product.estoque >= quantity // venda
Number.isFinite(unitCost) && unitCost > 0 // compra
```

### Dados de demonstração

`src/services/mockData.js` fornece `PRODUTOS_INICIAIS`, `VENDAS_INICIAIS` e `calcularResumo(vendas, produtos)`. Na primeira instalação sem dados guardados, existem produtos e vendas de demonstração; a lista de compras começa vazia. Depois da primeira gravação, os dados guardados passam a ser a fonte de verdade.

Não há botão de reinicialização de dados na aplicação. Para voltar aos dados iniciais durante testes, limpe os dados locais da aplicação ou use uma instalação de teste limpa; isso remove os dados guardados nesse dispositivo.

## 8. Tema claro e escuro

### Contexto `theme-context.js`

O tema é fornecido pelo `AppThemeProvider` e consumido com:

```js
const { mode, isDark, colors, setThemeMode } = useTheme();
```

O provider só disponibiliza os ecrãs depois de ler a preferência:

```js
const [mode, setMode] = useState('dark');
const [isLoading, setIsLoading] = useState(true);

const setThemeMode = useCallback(async (nextMode) => {
  if (nextMode !== 'dark' && nextMode !== 'light') {
    throw new Error('O modo de visualização selecionado é inválido.');
  }
  await AsyncStorage.setItem(STORAGE_KEY, nextMode);
  setMode(nextMode);
}, []);
```

`colors` inclui cores de fundo, superfícies, texto, contorno, primária, secundária e estados de sucesso/aviso/erro. As paletas `dark` e `light` estão definidas em `src/context/theme-context.js`.

Preferência persistida:

```js
const STORAGE_KEY = '@nhafin/theme-mode-v1';
await AsyncStorage.setItem(STORAGE_KEY, nextMode); // "dark" ou "light"
```

O padrão é escuro quando não existe preferência. A alteração só é aplicada depois de a gravação local ter sucesso. Se a leitura inicial falhar, o provider mostra erro e permite tentar novamente.

Ao criar um ecrã ou componente, use `useTheme()` para fundos, texto, bordas e estados, em vez de assumir que o tema é sempre escuro.

## 9. Passo a passo para alterações futuras

### Adicionar um componente reutilizável

1. Crie o ficheiro em `src/components/` (ou `src/screens/` se for uma composição de ecrã).
2. Receba dados e ações por propriedades quando possível; use `useAppData()` apenas quando o componente precisar diretamente do contexto.
3. Use `useTheme()` para cores e inclua estados vazio, carregamento ou erro quando aplicável.
4. Importe e utilize o componente no ecrã que precisa dele.
5. Execute `npm run lint` e as exportações necessárias.

### Adicionar uma rota

1. Decida se é um separador principal ou uma página secundária.
2. Para um separador, crie `src/app/tabs/nome.js` e registe-o com `<Tabs.Screen name="nome" ... />` em `src/app/tabs/_layout.js`.
3. Para uma página secundária, crie `src/app/nome.js` fora de `tabs/`; se precisar de opções de cabeçalho, configure `<Stack.Screen name="nome" ... />` em `src/app/_layout.js`.
4. Navegue para a rota pelo caminho derivado do ficheiro:

   ```js
   router.push('/nome');
   ```

5. Confirme se o botão de voltar e todos os caminhos de entrada continuam corretos.
6. Atualize este manual e verifique com:

   ```bash
   npm run lint
   npx expo export --platform android
   npx expo export --platform web
   ```

Não use `<Tabs.Screen options={{ href: null }}>` como substituto para uma rota secundária. Coloque páginas secundárias no Stack principal.

### Adicionar um novo campo persistido

1. Atualize o modelo no `AppDataContext`.
2. Atualize `createInitialData()` e a validação `isValidData()`.
3. Atualize as operações que criam ou alteram o campo.
4. Considere dados antigos já guardados: migre a versão do modelo explicitamente ou faça um fallback validado. Não assuma que todos os utilizadores começam com armazenamento vazio.
5. Atualize os formulários, histórico/relatórios e este manual.

## 10. Resolução de problemas

### `Cannot resolve entry file`

Confirme se `package.json` contém:

```json
"main": "expo-router/entry"
```

Depois instale dependências com `npm install` e inicie com `npm start`.

### Histórico ou Relatórios volta ao Painel

- Confirme que os ficheiros existem em `src/app/history.js` e `src/app/reports.js`.
- Confirme que os atalhos em `src/app/tabs/more.js` apontam para `/history` e `/reports`.
- Confirme que são rotas do Stack principal em `src/app/_layout.js`, não rotas ocultas nas tabs.

### Web: `Cannot connect to Expo CLI` ou WebSocket suspenso

1. Confirme que o servidor Expo continua ativo.
2. Recarregue o browser; se persistir, feche e volte a abrir a página pelo endereço mostrado no terminal.
3. Use a porta indicada pelo Expo (pode não ser `8081` ou `8082`).
4. Para outro dispositivo, use o QR code/endereço de rede e mantenha computador e dispositivo na mesma rede.

### Dados não carregam

O contexto apresenta a mensagem de erro e a ação **Tentar novamente**. Não apague manualmente AsyncStorage sem compreender que isso pode remover produtos, vendas e compras do dispositivo. Em desenvolvimento, verifique especialmente se os dados guardados correspondem à versão validada em `AppDataContext.js`.

## 11. Ficheiros de referência

- [Configuração Expo](./app.json)
- [Dependências e comandos](./package.json)
- [Layout principal](./src/app/_layout.js)
- [Layout das tabs](./src/app/tabs/_layout.js)
- [Contexto de dados](./src/context/AppDataContext.js)
- [Contexto de tema](./src/context/theme-context.js)
- [Dados iniciais](./src/services/mockData.js)
- [Manual resumido](./README.md)


## 12. Codigo-fonte completo e atualizado

Os blocos abaixo reproduzem integralmente os ficheiros de codigo e configuracao ativos do projeto. Ficheiros gerados, dependencias instaladas e directorios de ferramentas (`node_modules/`, `.expo/`, `.agents/`, `.kiro/`, `.open-design/`) ficam fora deste inventario.

### `App.js`

SHA-256: `8f5c4da6157b8f8f741f6e3fba1d072358a518a44fa5838aa8f72fedb5fe507b`

```jsx
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
```

### `index.js`

SHA-256: `5c157f4d44972d9c84415e1e4bda595b3abcd8cf733f8a9cd20935bec3eccc42`

```jsx
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
```

### `app.json`

SHA-256: `1e87d049f9f47cbef195d2f8780096b32a91fd7fbb893aca536d9d40ce9a091b`

```json
{
  "expo": {
    "name": "loja_na_esquina",
    "slug": "loja_na_esquina",
    "version": "1.0.0",
    "scheme": "loja_na_esquina",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

### `package.json`

SHA-256: `90023a40918ad9bd879c7495246cffae51bbac739fd54965a08ff47695823d83`

```json
{
  "name": "loja_na_esquina",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ui": "~58.0.29",
    "@react-native-async-storage/async-storage": "2.2.0",
    "autoskills": "^0.4.1",
    "expo": "~58.0.26",
    "expo-constants": "~58.0.16",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.32",
    "expo-status-bar": "~58.0.5",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-native": "0.88.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.30.1",
    "react-native-web": "^0.21.4"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true,
  "devDependencies": {
    "eslint": "^9.0.0",
    "eslint-config-expo": "~58.0.4"
  }
}
```

### `eslint.config.js`

SHA-256: `3b0c823fd936f964905db962e66e92e24773b7085c0c82750a4d4f0b1808c41c`

```jsx
// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
]);
```

### `src/DESIGN.md`

SHA-256: `a39e47cbd53c6bcc9ad2c3e729ac763fd4153dc5650a0cb73b79f51fe360e449`

```markdown
UI Design Requirements
Style:

Modern SaaS
Apple inspired
Dark mode first
Colors:

Primary: #2563EB
Secondary: #14B8A6
Requirements:

Rounded corners 16px
Cards with elevation
Smooth animations
Clean typography
Better visual hierarchy
Always improve existing screens following these rules.
```

### `src/app/_layout.js`

SHA-256: `abd80d3b2b182e3fee0f0a61cf11f3cb6c936e90bfba4c42acddf35364920248`

```jsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppDataProvider } from '../context/AppDataContext';
import { AppThemeProvider, useTheme } from '../context/theme-context';

function RootContent() {
  const { colors, isDark } = useTheme();
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={colors.background} />
      <AppDataProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="tabs" options={{ headerShown: false }} />
          <Stack.Screen
            name="history"
            options={{
              headerShown: true,
              title: '',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
            }}
          />
          <Stack.Screen
            name="reports"
            options={{
              headerShown: true,
              title: '',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
            }}
          />
        </Stack>
      </AppDataProvider>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <RootContent />
    </AppThemeProvider>
  );
}
```

### `src/app/history.js`

SHA-256: `de9f15dc62ecfafed7406d2d8c88a12a7058407c0cc0b72acd36d28abe20a927`

```jsx
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useAppData } from '../context/AppDataContext';
import { useTheme } from '../context/theme-context';

function formatCurrency(value) {
  return `FCFA ${value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}`;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString('pt-PT', { dateStyle: 'medium', timeStyle: 'short' });
}

export default function HistoryRoute() {
  const { data } = useAppData();
  const { colors } = useTheme();
  const entries = [
    ...data.vendas.map((sale) => ({
      ...sale, tipo: 'Venda',
      detalhe: sale.produtoNome
        ? `${sale.quantidade} un · ${formatCurrency(sale.precoUnitario)} / un`
        : `${sale.qtdItens} item(ns)`,
    })),
    ...data.compras.map((purchase) => ({
      ...purchase, tipo: 'Compra',
      detalhe: `${purchase.quantidade} un · ${formatCurrency(purchase.custoUnitario)} / un`,
    })),
  ].sort((a, b) => Date.parse(b.data) - Date.parse(a.data));

  return (
    <FlatList
      style={[styles.list, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}
      contentInsetAdjustmentBehavior="automatic"
      data={entries}
      keyExtractor={(item) => `${item.tipo}-${item.id}`}
      ListHeaderComponent={
        <>
          <Text style={[styles.eyebrow, { color: colors.muted }]}>VENDAS E COMPRAS</Text>
          <Text style={[styles.title, { color: colors.text }]}>Histórico</Text>
          <Text style={[styles.subtitle, { color: colors.secondaryText }]}>Movimentos guardados neste dispositivo.</Text>
        </>
      }
      ListEmptyComponent={<Text style={[styles.empty, { color: colors.secondaryText }]}>As vendas e compras registadas aparecerão aqui.</Text>}
      renderItem={({ item }) => (
        <View style={[styles.entry, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.entryInfo}>
            <View style={styles.heading}>
              <Text style={[styles.type, { color: item.tipo === 'Venda' ? colors.success : colors.primary }]}>{item.tipo}</Text>
              <Text style={[styles.date, { color: colors.muted }]}>{formatDate(item.data)}</Text>
            </View>
            <Text style={[styles.product, { color: colors.text }]}>{item.produtoNome || 'Movimento inicial'}</Text>
            <Text style={[styles.detail, { color: colors.secondaryText }]}>{item.detalhe}</Text>
          </View>
          <Text style={[styles.total, { color: colors.text }]}>{formatCurrency(item.total)}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { alignSelf: 'center', width: '100%', maxWidth: 680, paddingHorizontal: 18, paddingTop: 22, paddingBottom: 30, flexGrow: 1 },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 30, fontWeight: '800', marginTop: 8 },
  subtitle: { fontSize: 14, marginTop: 5, marginBottom: 14 },
  empty: { textAlign: 'center', marginTop: 32, lineHeight: 20 },
  entry: { borderWidth: 1, borderRadius: 16, padding: 14, marginVertical: 4, flexDirection: 'row', alignItems: 'center' },
  entryInfo: { flex: 1, marginRight: 10 },
  heading: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  type: { fontWeight: 'bold', marginRight: 8 },
  date: { fontSize: 11, flexShrink: 1 },
  product: { fontWeight: '600' },
  detail: { fontSize: 12, marginTop: 4 },
  total: { fontWeight: '700' },
});
```

### `src/app/reports.js`

SHA-256: `f938a2de521f6d87bdce8c283751509ccfb27c9abf4175cf493495d1ed63f89d`

```jsx
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CardMetrica } from '../components/CardMetrica';
import { useAppData } from '../context/AppDataContext';
import { useTheme } from '../context/theme-context';

function formatCurrency(value) {
  return `FCFA ${value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}`;
}

export default function ReportsRoute() {
  const { data } = useAppData();
  const { colors } = useTheme();
  const totalVendas = data.vendas.reduce((total, sale) => total + sale.total, 0);
  const totalCompras = data.compras.reduce((total, purchase) => total + purchase.total, 0);
  const totalUnidades = data.produtos.reduce((total, product) => total + product.estoque, 0);
  const valorPotencialStock = data.produtos.reduce(
    (total, product) => total + product.preco * product.estoque, 0
  );
  const stockBaixo = data.produtos.filter((product) => product.estoque < 10).length;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.content, { backgroundColor: colors.background }]} contentInsetAdjustmentBehavior="automatic">
      <Text style={[styles.title, { color: colors.text }]}>Relatórios</Text>
      <Text style={[styles.subtitle, { color: colors.secondaryText }]}>Resumo acumulado dos movimentos registados</Text>
      <View style={styles.metrics}>
        <CardMetrica titulo="Total de vendas" valor={formatCurrency(totalVendas)} cor={colors.success} />
        <CardMetrica titulo="Total de compras" valor={formatCurrency(totalCompras)} cor={colors.primary} />
        <CardMetrica titulo="Unidades em stock" valor={totalUnidades} cor={colors.secondary} />
        <CardMetrica titulo="Produtos com stock baixo" valor={stockBaixo} cor={colors.warning} />
      </View>
      <View style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.noteTitle, { color: colors.secondaryText }]}>Valor potencial do stock</Text>
        <Text style={[styles.noteValue, { color: colors.text }]}>{formatCurrency(valorPotencialStock)}</Text>
        <Text style={[styles.noteText, { color: colors.secondaryText }]}>Estimativa calculada com os preços atuais de venda; não representa lucro.</Text>
      </View>
      <Text style={[styles.counts, { color: colors.muted }]}>
        {data.vendas.length} venda(s) · {data.compras.length} compra(s)
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { alignSelf: 'center', width: '100%', maxWidth: 680, flexGrow: 1, paddingHorizontal: 18, paddingTop: 22, paddingBottom: 28 },
  title: { fontSize: 30, fontWeight: '800' },
  subtitle: { marginTop: 5, marginBottom: 14 },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginBottom: 12 },
  note: { borderWidth: 1, borderRadius: 16, padding: 14, marginVertical: 4 },
  noteTitle: { fontSize: 12 },
  noteValue: { fontSize: 20, fontWeight: '800', marginTop: 4 },
  noteText: { fontSize: 12, lineHeight: 18, marginTop: 6 },
  counts: { fontSize: 12, marginTop: 12, textAlign: 'center' },
});
```

### `src/app/tabs/_layout.js`

SHA-256: `b8e3f165aa243fcf20979681c691d156581fcab84cb1f168ee1c6b9c9d625f44`

```jsx
import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/theme-context';

function TabIcon({ color, symbol }) {
  return <Text style={{ color, fontSize: 19, fontWeight: '700' }}>{symbol}</Text>;
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <Tabs screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62 + insets.bottom,
          paddingTop: 6,
          paddingBottom: Math.max(insets.bottom, 6),
        },
      }}>
        <Tabs.Screen name="index" options={{ title: 'Painel', tabBarLabel: 'Painel', tabBarIcon: ({ color }) => <TabIcon color={color} symbol="⌂" /> }} />
        <Tabs.Screen name="products" options={{ title: 'Produtos', tabBarLabel: 'Stock', tabBarIcon: ({ color }) => <TabIcon color={color} symbol="▦" /> }} />
        <Tabs.Screen name="sales" options={{ title: 'Vendas', tabBarLabel: 'Vender', tabBarIcon: ({ color }) => <TabIcon color={color} symbol="↗" /> }} />
        <Tabs.Screen name="purchase" options={{ title: 'Compras', tabBarLabel: 'Comprar', tabBarIcon: ({ color }) => <TabIcon color={color} symbol="↙" /> }} />
        <Tabs.Screen name="more" options={{ title: 'Mais', tabBarLabel: 'Mais', tabBarIcon: ({ color }) => <TabIcon color={color} symbol="•••" /> }} />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = {
  safeArea: { flex: 1 },
};
```

### `src/app/tabs/index.js`

SHA-256: `e4bb27cf273918906418b329d9bcc38c717f21f85c55facf2e6374cfa30cec54`

```jsx
import { HomeScreen } from '../../screens/homescreen';
import { useAppData } from '../../context/AppDataContext';

export default function DashboardRoute() {
  const { data } = useAppData();
  return <HomeScreen produtos={data.produtos} vendas={data.vendas} />;
}
```

### `src/app/tabs/more.js`

SHA-256: `eb973d76e6f4a70f51186868804eac0108cf2f24d6020e3772606daf96c662d2`

```jsx
import { useState } from 'react';
import { Host, Switch } from '@expo/ui';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppData } from '../../context/AppDataContext';
import { useTheme } from '../../context/theme-context';

function MenuCard({ title, description, colors, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
    >
      <View style={styles.cardCopy}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.cardDescription, { color: colors.secondaryText }]}>{description}</Text>
      </View>
      <Text style={[styles.arrow, { color: colors.muted }]}>›</Text>
    </Pressable>
  );
}

export default function MoreRoute() {
  const router = useRouter();
  const { data } = useAppData();
  const { colors, isDark, setThemeMode } = useTheme();
  const [isSavingTheme, setIsSavingTheme] = useState(false);
  const [themeError, setThemeError] = useState('');

  const handleThemeChange = async (enabled) => {
    setIsSavingTheme(true);
    setThemeError('');
    try {
      await setThemeMode(enabled ? 'dark' : 'light');
    } catch (error) {
      setThemeError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsSavingTheme(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={[styles.eyebrow, { color: colors.muted }]}>NHAFIN · GESTÃO DA LOJA</Text>
      <Text style={[styles.title, { color: colors.text }]}>Mais opções</Text>
      <Text style={[styles.subtitle, { color: colors.secondaryText }]}>Consulte movimentos e acompanhe o negócio.</Text>
      <MenuCard
        title="Histórico"
        description={`${data.vendas.length} venda(s) · ${data.compras.length} compra(s)`}
        colors={colors}
        onPress={() => router.push('/history')}
      />
      <MenuCard
        title="Relatórios"
        description="Resumo de vendas, compras e stock"
        colors={colors}
        onPress={() => router.push('/reports')}
      />

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Aparência</Text>
      <View style={[styles.themeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.themeCopy}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Modo escuro</Text>
          <Text style={[styles.cardDescription, { color: colors.secondaryText }]}>
            Escolha entre visualização clara e escura.
          </Text>
        </View>
        <Host matchContents>
          <Switch
            label="Modo escuro"
            value={isDark}
            onValueChange={handleThemeChange}
            disabled={isSavingTheme}
          />
        </Host>
      </View>
      {themeError ? <Text style={[styles.themeError, { color: colors.danger }]}>{themeError}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 680,
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 28,
    gap: 10,
  },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 30, fontWeight: '800', marginTop: 8 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 5, marginBottom: 8 },
  card: {
    minHeight: 72,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardPressed: { opacity: 0.78 },
  cardCopy: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700' },
  cardDescription: { fontSize: 12, marginTop: 5 },
  arrow: { fontSize: 28, paddingLeft: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 18, marginBottom: 2 },
  themeCard: {
    minHeight: 82,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  themeCopy: { flex: 1 },
  themeError: { fontSize: 12, lineHeight: 18 },
});
```

### `src/app/tabs/products.js`

SHA-256: `db7aec96c21982a01e6cb79e5da5e4ea7a643fde748d61f3b307383abf5288ab`

```jsx
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FormProdutoScreen } from '../../screens/formprodutoscreen';
import { useAppData } from '../../context/AppDataContext';
import { useTheme } from '../../context/theme-context';

export default function ProductsRoute() {
  const { data, addProduct } = useAppData();
  const { colors } = useTheme();
  const [showForm, setShowForm] = useState(false);
  return (
    <FlatList
      style={[styles.list, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}
      contentInsetAdjustmentBehavior="automatic"
      data={data.produtos}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <>
          <Text style={[styles.eyebrow, { color: colors.muted }]}>CATÁLOGO E INVENTÁRIO</Text>
          <Text style={[styles.title, { color: colors.text }]}>Produtos</Text>
          <Text style={[styles.subtitle, { color: colors.secondaryText }]}>{data.produtos.length} produto(s) no catálogo</Text>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.primary }]}
            accessibilityRole="button"
            accessibilityState={{ expanded: showForm }}
            onPress={() => setShowForm((visible) => !visible)}
          >
            <Text style={styles.addButtonText}>{showForm ? 'Fechar formulário' : '+ Novo produto'}</Text>
          </TouchableOpacity>
          {showForm && <FormProdutoScreen onAdicionarProduto={addProduct} />}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Stock atual</Text>
        </>
      }
      ListEmptyComponent={<Text style={[styles.empty, { color: colors.secondaryText }]}>Ainda não há produtos cadastrados.</Text>}
      renderItem={({ item }) => (
        <View style={[styles.productRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.productDetails}>
            <Text style={[styles.productName, { color: colors.text }]}>{item.nome}</Text>
            <Text style={[styles.price, { color: colors.secondaryText }]}>FCFA {item.preco.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}</Text>
          </View>
          <Text style={[
            styles.stock,
            item.estoque < 10
              ? { color: colors.warning, backgroundColor: colors.background }
              : { color: colors.success, backgroundColor: colors.raised },
          ]}>
            {item.estoque} un
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { alignSelf: 'center', width: '100%', maxWidth: 680, paddingHorizontal: 18, paddingTop: 22, paddingBottom: 30 },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 30, fontWeight: '800', marginTop: 8 },
  subtitle: { fontSize: 14, marginTop: 5, marginBottom: 16 },
  addButton: { borderRadius: 12, alignItems: 'center', padding: 13, minHeight: 48, justifyContent: 'center' },
  addButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 22, marginBottom: 8 },
  empty: { paddingVertical: 12 },
  productRow: { borderWidth: 1, borderRadius: 16, padding: 14, marginVertical: 4, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productDetails: { flex: 1, marginRight: 12 },
  productName: { fontWeight: '600' },
  price: { fontSize: 12, marginTop: 4 },
  stock: { fontWeight: '700', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
});
```

### `src/app/tabs/purchase.js`

SHA-256: `d3cf4fdbb572c884a4dc32e5777b40457dc0f5846c3722983e763662435c5c0c`

```jsx
import { TransactionForm } from '../../components/TransactionForm';
import { useAppData } from '../../context/AppDataContext';

export default function PurchasesRoute() {
  const { data, registerPurchase } = useAppData();
  return <TransactionForm type="purchase" products={data.produtos} onSubmit={registerPurchase} />;
}
```

### `src/app/tabs/sales.js`

SHA-256: `c964e170204bbc8fe96be9c5aee50d249610e55c44d07d89e7c7c28443d98c93`

```jsx
import { TransactionForm } from '../../components/TransactionForm';
import { useAppData } from '../../context/AppDataContext';

export default function SalesRoute() {
  const { data, registerSale } = useAppData();
  return <TransactionForm type="sale" products={data.produtos} onSubmit={registerSale} />;
}
```

### `src/components/CardMetrica.js`

SHA-256: `aaa34c3047cac5bc52090d5178f58cd1c247b70225232986459d7d18cf673482`

```jsx
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/theme-context';

export function CardMetrica({ titulo, valor, cor }) {
  const { colors } = useTheme();
  const valueColor = cor ?? colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderTopColor: valueColor }]}>
      <Text style={[styles.title, { color: colors.secondaryText }]}>{titulo}</Text>
      <Text style={[styles.value, { color: valueColor }]} numberOfLines={1} adjustsFontSizeToFit>
        {valor}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16, borderWidth: 1, borderTopWidth: 3,
    flexBasis: '47%', flexGrow: 1, margin: 4, minHeight: 82,
    padding: 12, justifyContent: 'space-between',
  },
  title: { fontSize: 11, fontWeight: '600' },
  value: { fontSize: 18, fontWeight: '800', marginTop: 8 },
});
```

### `src/components/TransactionForm.js`

SHA-256: `95f822e82dd24b8fb20e2cc28f609f6692d32701a01cbdc4a35e7a2a033b9da9`

```jsx
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/theme-context';

function formatCurrency(value) {
  return `FCFA ${value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}`;
}

export function TransactionForm({ type, products, onSubmit }) {
  const { colors } = useTheme();
  const isPurchase = type === 'purchase';
  const availableProducts = isPurchase ? products : products.filter((product) => product.estoque > 0);
  const [selectedProductId, setSelectedProductId] = useState(availableProducts[0]?.id ?? '');
  const [quantity, setQuantity] = useState('1');
  const [unitCost, setUnitCost] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const selectedProduct = products.find((product) => product.id === selectedProductId);

  const handleSubmit = async () => {
    const quantityNumber = Number(quantity);
    const unitCostNumber = Number(unitCost.replace(',', '.'));

    if (!selectedProduct) {
      Alert.alert('Produto necessário', 'Cadastre ou selecione um produto antes de continuar.');
      return;
    }
    if (!Number.isInteger(quantityNumber) || quantityNumber <= 0) {
      Alert.alert('Quantidade inválida', 'Informe uma quantidade inteira maior que zero.');
      return;
    }
    if (isPurchase && (!Number.isFinite(unitCostNumber) || unitCostNumber <= 0)) {
      Alert.alert('Custo inválido', 'Informe um custo unitário maior que zero.');
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit(isPurchase
        ? { productId: selectedProduct.id, quantity: quantityNumber, unitCost: unitCostNumber }
        : { productId: selectedProduct.id, quantity: quantityNumber });
      setQuantity('1'); setUnitCost('');
      Alert.alert('Sucesso', isPurchase ? 'Compra registada e stock atualizado.' : 'Venda registada e stock atualizado.');
    } catch (error) {
      Alert.alert('Não foi possível guardar', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  const quantityNumber = Number(quantity);
  const estimatedTotal = selectedProduct && Number.isInteger(quantityNumber) && quantityNumber > 0
    ? isPurchase
      ? Number(unitCost.replace(',', '.')) * quantityNumber
      : selectedProduct.preco * quantityNumber
    : null;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={[styles.container, { backgroundColor: colors.background }]} contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled">
      <Text style={[styles.eyebrow, { color: colors.secondaryText }]}>{isPurchase ? 'REPOSIÇÃO DE STOCK' : 'VENDA AO CLIENTE'}</Text>
      <Text style={[styles.pageTitle, { color: colors.text }]}>{isPurchase ? 'Registar compra' : 'Registar venda'}</Text>
      <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
        {isPurchase ? 'Registe a entrada de unidades e o custo pago.' : 'Escolha o produto e confirme a quantidade vendida.'}
      </Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.text }]}>Produto</Text>
        {availableProducts.length === 0 ? (
          <Text style={[styles.empty, { color: colors.secondaryText }]}>
            {isPurchase ? 'Cadastre um produto antes de registar uma compra.' : 'Não há produtos com stock disponível.'}
          </Text>
        ) : (
          <View style={styles.productList}>
            {availableProducts.map((product) => {
              const isSelected = product.id === selectedProductId;
              return (
                <TouchableOpacity
                  key={product.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={[
                    styles.productOption,
                    { backgroundColor: colors.raised, borderColor: colors.border },
                    isSelected && { backgroundColor: colors.secondarySoft, borderColor: colors.secondary },
                  ]}
                  onPress={() => setSelectedProductId(product.id)}
                >
                  <Text style={[styles.productName, { color: isSelected ? colors.secondaryTextStrong : colors.text }]}>{product.nome}</Text>
                  <Text style={[styles.productDetails, { color: isSelected ? colors.secondaryTextStrong : colors.secondaryText }]}>
                    {isPurchase
                      ? `${product.estoque} un em stock`
                      : `${product.estoque} un · ${formatCurrency(product.preco)}`}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <Text style={[styles.label, { color: colors.text }]}>Quantidade</Text>
        <TextInput style={[styles.input, { backgroundColor: colors.raised, color: colors.text }]} placeholderTextColor={colors.muted} keyboardType="number-pad" value={quantity} onChangeText={setQuantity} placeholder="Ex.: 2" />
        {isPurchase && (
          <>
            <Text style={[styles.label, { color: colors.text }]}>Custo unitário (FCFA)</Text>
            <TextInput style={[styles.input, { backgroundColor: colors.raised, color: colors.text }]} placeholderTextColor={colors.muted} keyboardType="decimal-pad" value={unitCost} onChangeText={setUnitCost} placeholder="Ex.: 1000" />
          </>
        )}
        {estimatedTotal !== null && Number.isFinite(estimatedTotal) && (
          <Text style={[styles.total, { color: colors.text }]}>Total: {formatCurrency(estimatedTotal)}</Text>
        )}
        <TouchableOpacity
          style={[styles.submitButton, { backgroundColor: colors.primary }, (isSaving || availableProducts.length === 0) && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={isSaving || availableProducts.length === 0}
        >
          <Text style={styles.submitText}>
            {isSaving ? 'A guardar...' : isPurchase ? 'Confirmar compra' : 'Confirmar venda'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignSelf: 'center', width: '100%', maxWidth: 680, flexGrow: 1, paddingHorizontal: 18, paddingTop: 22, paddingBottom: 28 },
  eyebrow: { fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  pageTitle: { fontSize: 28, fontWeight: '800', marginTop: 8 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 5, marginBottom: 16 },
  card: { borderWidth: 1, borderRadius: 16, padding: 16 },
  label: { fontWeight: '600', marginBottom: 7, marginTop: 10 },
  productList: { gap: 8 },
  productOption: { borderWidth: 1, borderRadius: 12, padding: 12 },
  productName: { fontWeight: '600' },
  productDetails: { fontSize: 12, marginTop: 4 },
  empty: { lineHeight: 20, paddingVertical: 12 },
  input: { borderRadius: 12, padding: 12, fontSize: 16 },
  total: { fontSize: 18, fontWeight: '700', marginTop: 18 },
  submitButton: { borderRadius: 12, alignItems: 'center', padding: 14, marginTop: 18 },
  disabledButton: { opacity: 0.5 },
  submitText: { color: '#FFFFFF', fontWeight: 'bold' },
});
```

### `src/context/AppDataContext.js`

SHA-256: `69ee70378b971a1c896f6c285c490852bf8eed63e488ee7f02696db68730864d`

```jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from './theme-context';
import { PRODUTOS_INICIAIS, VENDAS_INICIAIS } from '../services/mockData';

const STORAGE_KEY = '@nhafin/app-data-v1';
const AppDataContext = createContext(null);

function createInitialData() {
  return {
    version: 1,
    produtos: PRODUTOS_INICIAIS,
    vendas: VENDAS_INICIAIS,
    compras: [],
  };
}

function isValidData(data) {
  return Boolean(
    data &&
    data.version === 1 &&
    Array.isArray(data.produtos) &&
    data.produtos.every((product) =>
      product &&
      typeof product.id === 'string' &&
      typeof product.nome === 'string' &&
      Number.isFinite(product.preco) &&
      Number.isInteger(product.estoque)
    ) &&
    Array.isArray(data.vendas) &&
    data.vendas.every((sale) => sale && Number.isFinite(sale.total)) &&
    Array.isArray(data.compras) &&
    data.compras.every((purchase) => purchase && Number.isFinite(purchase.total))
  );
}

function parseStoredData(value) {
  const data = JSON.parse(value);
  if (!isValidData(data)) {
    throw new Error('Os dados guardados não têm um formato válido.');
  }
  return data;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function AppDataProvider({ children }) {
  const { colors } = useTheme();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const dataRef = useRef(null);
  const writeQueue = useRef(Promise.resolve());

  const readData = useCallback(async () => {
      const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
      return storedValue === null
        ? createInitialData()
        : parseStoredData(storedValue);
  }, []);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const loadedData = await readData();
      dataRef.current = loadedData;
      setData(loadedData);
    } catch (error) {
      dataRef.current = null;
      setData(null);
      setLoadError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  }, [readData]);

  useEffect(() => {
    let isActive = true;

    readData().then((loadedData) => {
      if (!isActive) return;
      dataRef.current = loadedData;
      setData(loadedData);
    }).catch((error) => {
      if (!isActive) return;
      dataRef.current = null;
      setData(null);
      setLoadError(error instanceof Error ? error.message : String(error));
    }).finally(() => {
      if (isActive) setIsLoading(false);
    });

    return () => {
      isActive = false;
    };
  }, [readData]);

  const commit = useCallback((update) => {
    const operation = writeQueue.current.then(async () => {
      if (!dataRef.current) {
        throw new Error('Os dados ainda não estão disponíveis. Tente novamente.');
      }
      const nextData = update(dataRef.current);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      dataRef.current = nextData;
      setData(nextData);
    });

    writeQueue.current = operation.then(() => undefined, () => undefined);
    return operation;
  }, []);

  const addProduct = useCallback((product) => commit((current) => ({
    ...current,
    produtos: [{
      id: createId(),
      nome: product.nome.trim(),
      preco: product.preco,
      estoque: product.estoque,
    }, ...current.produtos],
  })), [commit]);

  const registerSale = useCallback(({ productId, quantity }) => commit((current) => {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('A quantidade da venda deve ser um número inteiro maior que zero.');
    }
    const product = current.produtos.find((item) => item.id === productId);
    if (!product) {
      throw new Error('O produto selecionado já não existe.');
    }
    if (product.estoque < quantity) {
      throw new Error(`Stock insuficiente. Disponível: ${product.estoque} unidade(s).`);
    }

    const total = product.preco * quantity;
    const sale = {
      id: createId(),
      data: new Date().toISOString(),
      produtoId: product.id,
      produtoNome: product.nome,
      quantidade: quantity,
      precoUnitario: product.preco,
      qtdItens: quantity,
      total,
    };

    return {
      ...current,
      produtos: current.produtos.map((item) =>
        item.id === product.id ? { ...item, estoque: item.estoque - quantity } : item
      ),
      vendas: [sale, ...current.vendas],
    };
  }), [commit]);

  const registerPurchase = useCallback(({ productId, quantity, unitCost }) => commit((current) => {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('A quantidade da compra deve ser um número inteiro maior que zero.');
    }
    if (!Number.isFinite(unitCost) || unitCost <= 0) {
      throw new Error('O custo unitário deve ser maior que zero.');
    }
    const product = current.produtos.find((item) => item.id === productId);
    if (!product) {
      throw new Error('O produto selecionado já não existe.');
    }

    const purchase = {
      id: createId(),
      data: new Date().toISOString(),
      produtoId: product.id,
      produtoNome: product.nome,
      quantidade: quantity,
      custoUnitario: unitCost,
      total: unitCost * quantity,
    };

    return {
      ...current,
      produtos: current.produtos.map((item) =>
        item.id === product.id ? { ...item, estoque: item.estoque + quantity } : item
      ),
      compras: [purchase, ...current.compras],
    };
  }), [commit]);

  const contextValue = useMemo(() => ({
    data,
    addProduct,
    registerSale,
    registerPurchase,
  }), [data, addProduct, registerSale, registerPurchase]);

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.message, { color: colors.secondaryText }]}>A carregar os dados...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorTitle, { color: colors.text }]}>Não foi possível carregar os dados</Text>
        <Text style={[styles.message, { color: colors.secondaryText }]}>{loadError}</Text>
        <TouchableOpacity style={[styles.retryButton, { backgroundColor: colors.primary }]} onPress={loadData}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <AppDataContext.Provider value={contextValue}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = React.use(AppDataContext);
  if (!context) {
    throw new Error('useAppData deve ser utilizado dentro de AppDataProvider.');
  }
  return context;
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  message: { textAlign: 'center', marginTop: 12 },
  errorTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
  retryButton: { padding: 12, borderRadius: 12, marginTop: 18 },
  retryText: { color: '#FFFFFF', fontWeight: 'bold' },
});
```

### `src/context/theme-context.js`

SHA-256: `60c84ee3ecc554028472826756e80dba6e80f22e95afbada724997dcddced8d8`

```jsx
import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const STORAGE_KEY = '@nhafin/theme-mode-v1';
const ThemeContext = createContext(null);

const palettes = {
  dark: {
    background: '#10141B',
    surface: '#191F29',
    raised: '#202834',
    border: '#303A48',
    text: '#F4F7FB',
    secondaryText: '#A7B1C0',
    muted: '#7E8A9B',
    primary: '#2563EB',
    primarySoft: 'rgba(37, 99, 235, 0.17)',
    primaryText: '#A8C1FF',
    secondary: '#14B8A6',
    secondarySoft: 'rgba(20, 184, 166, 0.16)',
    secondaryTextStrong: '#74E1D2',
    success: '#74E1D2',
    warning: '#F79009',
    danger: '#FDA29B',
  },
  light: {
    background: '#F5F6F8',
    surface: '#FFFFFF',
    raised: '#FFFFFF',
    border: '#E4E7EC',
    text: '#17212B',
    secondaryText: '#667085',
    muted: '#667085',
    primary: '#2563EB',
    primarySoft: '#EFF4FF',
    primaryText: '#2457C5',
    secondary: '#14B8A6',
    secondarySoft: '#E6F7F5',
    secondaryTextStrong: '#10756B',
    success: '#14804A',
    warning: '#B54708',
    danger: '#B42318',
  },
};

export function AppThemeProvider({ children }) {
  const [mode, setMode] = useState('dark');
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const readPreference = useCallback(async () => {
      const savedMode = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedMode !== null && savedMode !== 'dark' && savedMode !== 'light') {
        throw new Error('A preferência de tema guardada é inválida.');
      }
      return savedMode ?? 'dark';
  }, []);

  const loadPreference = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      setMode(await readPreference());
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  }, [readPreference]);

  useEffect(() => {
    let isActive = true;

    readPreference().then((savedMode) => {
      if (isActive) setMode(savedMode);
    }).catch((error) => {
      if (isActive) {
        setLoadError(error instanceof Error ? error.message : String(error));
      }
    }).finally(() => {
      if (isActive) setIsLoading(false);
    });

    return () => {
      isActive = false;
    };
  }, [readPreference]);

  const setThemeMode = useCallback(async (nextMode) => {
    if (nextMode !== 'dark' && nextMode !== 'light') {
      throw new Error('O modo de visualização selecionado é inválido.');
    }
    await AsyncStorage.setItem(STORAGE_KEY, nextMode);
    setMode(nextMode);
  }, []);

  const value = useMemo(() => ({
    mode,
    isDark: mode === 'dark',
    colors: palettes[mode],
    setThemeMode,
  }), [mode, setThemeMode]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={palettes.dark.primary} />
        <Text style={styles.message}>A carregar a preferência de visualização...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Não foi possível carregar a visualização</Text>
        <Text style={styles.message}>{loadError}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadPreference}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = React.use(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser utilizado dentro de AppThemeProvider.');
  }
  return context;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#10141B',
  },
  message: { color: '#A7B1C0', textAlign: 'center', marginTop: 12 },
  errorTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', color: '#F4F7FB' },
  retryButton: { backgroundColor: '#2563EB', padding: 12, borderRadius: 12, marginTop: 18 },
  retryText: { color: '#FFFFFF', fontWeight: '700' },
});
```

### `src/screens/formprodutoscreen.js`

SHA-256: `04cf7b0cac0934d18dc3d5f8ffef0d2757862df0563f17b6bc6ea286f2fbf609`

```jsx
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/theme-context';

export function FormProdutoScreen({ onAdicionarProduto }) {
  const { colors } = useTheme();
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSalvar = async () => {
    const precoNumerico = Number(preco.replace(',', '.'));
    const estoqueNumerico = Number(estoque);

    if (!nome.trim() || !preco.trim() || !estoque.trim()) {
      Alert.alert('Erro', 'Preencha o nome, o preço e a quantidade em stock.');
      return;
    }
    if (!Number.isFinite(precoNumerico) || precoNumerico <= 0) {
      Alert.alert('Erro', 'O preço deve ser maior que zero.');
      return;
    }
    if (!Number.isInteger(estoqueNumerico) || estoqueNumerico < 0) {
      Alert.alert('Erro', 'A quantidade em stock deve ser um número inteiro igual ou maior que zero.');
      return;
    }

    const novoProduto = { nome: nome.trim(), preco: precoNumerico, estoque: estoqueNumerico };
    setIsSaving(true);
    try {
      await onAdicionarProduto(novoProduto);
      setNome(''); setPreco(''); setEstoque('');
      Alert.alert('Sucesso', 'Produto cadastrado com sucesso!');
    } catch (error) {
      Alert.alert('Erro', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.formTitle, { color: colors.text }]}>Novo Produto</Text>
      <TextInput style={[styles.input, { backgroundColor: colors.raised, color: colors.text }]} placeholderTextColor={colors.muted} placeholder="Nome do produto" value={nome} onChangeText={setNome} />
      <View style={styles.row}>
        <TextInput style={[styles.input, styles.halfInput, { backgroundColor: colors.raised, color: colors.text }]} placeholderTextColor={colors.muted} placeholder="Preço (fcfa)" keyboardType="decimal-pad" value={preco} onChangeText={setPreco} />
        <TextInput style={[styles.input, styles.halfInput, { backgroundColor: colors.raised, color: colors.text }]} placeholderTextColor={colors.muted} placeholder="Qtd Estoque" keyboardType="numeric" value={estoque} onChangeText={setEstoque} />
      </View>
      <TouchableOpacity style={[styles.btnSalvar, { backgroundColor: colors.primary }]} onPress={handleSalvar} disabled={isSaving}>
        <Text style={styles.btnSalvarTexto}>{isSaving ? 'A guardar...' : 'Cadastrar Produto'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  formCard: { borderWidth: 1, padding: 16, borderRadius: 16, marginTop: 12 },
  formTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  input: { padding: 12, borderRadius: 12, marginBottom: 8, fontSize: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  halfInput: { flex: 1, marginHorizontal: 3 },
  btnSalvar: { padding: 13, borderRadius: 12, alignItems: 'center', marginTop: 2 },
  btnSalvarTexto: { color: '#FFFFFF', fontWeight: '700' },
});
```

### `src/screens/homescreen.js`

SHA-256: `3d7797e5431b2562560ff103a336d28e2c624fb815046d67326a0fd584051f50`

```jsx
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/theme-context';
import { calcularResumo } from '../services/mockData';

function formatCurrency(value) {
  return `FCFA ${Math.round(value).toLocaleString('fr-FR')}`;
}

function QuickAction({ title, hint, symbol, variant, colors, onPress }) {
  const isPurchase = variant === 'purchase';
  const accent = isPurchase ? colors.secondary : colors.primary;
  const iconBackground = isPurchase ? colors.secondarySoft : colors.primarySoft;
  const iconColor = isPurchase ? colors.secondaryTextStrong : colors.primaryText;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={isPurchase ? 'Abrir o formulário de compra' : 'Abrir o formulário de venda'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: colors.raised, borderColor: accent },
        pressed && styles.actionPressed,
      ]}
    >
      <View style={[styles.actionSymbol, { backgroundColor: iconBackground }]}>
        <Text style={[styles.actionSymbolText, { color: iconColor }]}>
          {symbol}
        </Text>
      </View>
      <View>
        <Text style={[styles.actionTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.actionHint, { color: colors.secondaryText }]}>{hint}</Text>
      </View>
    </Pressable>
  );
}

function LowStockItem({ product, colors }) {
  return (
    <View style={[styles.productRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.productCopy}>
        <Text style={[styles.productName, { color: colors.text }]}>{product.nome}</Text>
        <Text style={[styles.productPrice, { color: colors.muted }]}>{formatCurrency(product.preco)} por unidade</Text>
      </View>
      <Text style={[
        styles.stockCount,
        { color: colors.secondaryTextStrong, backgroundColor: colors.secondarySoft, borderColor: colors.secondary },
      ]}>
        {product.estoque} un.
      </Text>
    </View>
  );
}

export function HomeScreen({ produtos = [], vendas = [] }) {
  const router = useRouter();
  const { colors } = useTheme();
  const { totalVendido, totalProdutos, estoqueBaixo } = calcularResumo(vendas, produtos);
  const produtosBaixos = produtos.filter((product) => product.estoque < 10);

  return (
    <FlatList
      style={[styles.list, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}
      contentInsetAdjustmentBehavior="automatic"
      data={produtosBaixos}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <>
          <View style={styles.brand}>
            <View style={[styles.brandMark, { backgroundColor: colors.primarySoft, borderColor: colors.primary }]}>
              <Text style={[styles.brandInitial, { color: colors.primaryText }]}>N</Text>
            </View>
            <Text style={[styles.brandName, { color: colors.secondaryText }]}>NHAFIN</Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>Painel</Text>
          <Text style={[styles.subtitle, { color: colors.secondaryText }]}>Resumo do negócio e atalhos para as operações.</Text>

          <View style={[styles.salesCard, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
            <View style={[styles.salesHalo, { borderColor: colors.primary }]} />
            <Text style={[styles.metricLabel, { color: colors.secondaryText }]}>Vendas registadas</Text>
            <View>
              <Text style={[styles.salesValue, { color: colors.text }]} numberOfLines={1} adjustsFontSizeToFit>
                {formatCurrency(totalVendido)}
              </Text>
              <Text style={[styles.salesCaption, { color: colors.muted }]}>Total acumulado</Text>
            </View>
          </View>

          <View style={styles.metrics}>
            <View style={[styles.metric, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.metricLabel, { color: colors.secondaryText }]}>Produtos</Text>
              <Text style={[styles.metricValue, { color: colors.text }]}>{totalProdutos}</Text>
            </View>
            <View style={[styles.metric, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.metricLabel, { color: colors.secondaryText }]}>Stock baixo</Text>
              <Text style={[styles.lowStockValue, { color: colors.secondary }]}>{estoqueBaixo}</Text>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Acesso rápido</Text>
          <View style={styles.actions}>
            <QuickAction
              title="Registar venda"
              hint="Baixar stock e guardar o total"
              symbol="↗"
              variant="sale"
              colors={colors}
              onPress={() => router.push('/tabs/sales')}
            />
            <QuickAction
              title="Registar compra"
              hint="Adicionar unidades ao stock"
              symbol="↙"
              variant="purchase"
              colors={colors}
              onPress={() => router.push('/tabs/purchase')}
            />
          </View>

          <View style={styles.stockHeading}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Produtos a repor</Text>
            <Text style={[styles.sectionNote, { color: colors.muted }]}>Abaixo de 10 un.</Text>
          </View>
          {produtosBaixos.length === 0 && (
            <Text style={[styles.empty, { color: colors.secondaryText, borderColor: colors.border }]}>Não há produtos com stock baixo.</Text>
          )}
        </>
      }
      renderItem={({ item }) => <LowStockItem product={item} colors={colors} />}
      ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      ListFooterComponent={<View style={styles.footer} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 680,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 30 },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandInitial: { fontSize: 14, fontWeight: '700' },
  brandName: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 32, fontWeight: '700', letterSpacing: -1.2 },
  subtitle: { fontSize: 14, lineHeight: 21, marginTop: 8, marginBottom: 22 },
  salesCard: {
    minHeight: 154,
    justifyContent: 'space-between',
    overflow: 'hidden',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 5,
  },
  salesHalo: {
    position: 'absolute',
    top: -34,
    right: -37,
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 1,
  },
  metricLabel: { fontSize: 13, fontWeight: '600' },
  salesValue: { fontSize: 38, fontWeight: '700', letterSpacing: -1.7 },
  salesCaption: { fontSize: 12, marginTop: 9 },
  metrics: { flexDirection: 'row', gap: 12, marginTop: 12 },
  metric: {
    flex: 1,
    minHeight: 92,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 3,
  },
  metricValue: { fontSize: 23, fontWeight: '700', marginTop: 8 },
  lowStockValue: { fontSize: 23, fontWeight: '700', marginTop: 8 },
  sectionTitle: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },
  stockHeading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 26,
    marginBottom: 12,
  },
  sectionNote: { fontSize: 12, flexShrink: 0 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 12 },
  action: {
    flex: 1,
    minHeight: 126,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
  },
  actionPressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  actionSymbol: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionSymbolText: { fontSize: 17, fontWeight: '700' },
  actionTitle: { fontSize: 14, fontWeight: '700', lineHeight: 18 },
  actionHint: { fontSize: 11, lineHeight: 15, marginTop: 4 },
  productRow: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 3,
  },
  productCopy: { flex: 1, minWidth: 0 },
  productName: { fontSize: 13, fontWeight: '600', flexShrink: 1 },
  productPrice: { fontSize: 11, marginTop: 4 },
  stockCount: {
    maxWidth: 108,
    flexShrink: 1,
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  itemSeparator: { height: 8 },
  empty: {
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    fontSize: 13,
    lineHeight: 20,
  },
  footer: { height: 8 },
});
```

### `src/services/mockData.js`

SHA-256: `4fe54791ad9abd462a6b40a1b782ef18998e92375165ba4229153d5428cf6a95`

```jsx
export const PRODUTOS_INICIAIS = [
  { id: '1', nome: 'Café Torrado 500g', preco: 15.50, estoque: 12 },
  { id: '2', nome: 'Açúcar Refinado 1kg', preco: 4.20, estoque: 25 },
  { id: '3', nome: 'Leite Integral 1L', preco: 5.80, estoque: 8 },
];

export const VENDAS_INICIAIS = [
  { id: '101', data: '2026-11-08', total: 31.00, qtdItens: 2 },
  { id: '102', data: '2026-11-07', total: 15.80, qtdItens: 3 },
];

export function calcularResumo(vendas = [], produtos = []) {
  const totalVendido = vendas.reduce((acc, v) => acc + v.total, 0);
  const totalProdutos = produtos.length;
  const estoqueBaixo = produtos.filter(p => p.estoque < 10).length;
  return { totalVendido, totalProdutos, estoqueBaixo };
}
```

