import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { piniaNotificationsPlugin } from './plugins/piniaNotificationsPlugin';
import { piniaLocalStoragePlugin } from './plugins/piniaLocalStoragePlugin';
import App from './App.vue';
import router from './router';
import './assets/styles/main.scss';

const app = createApp(App);
const pinia = createPinia();


pinia.use(piniaNotificationsPlugin);
pinia.use(piniaLocalStoragePlugin);

app.use(pinia);
app.use(router);

app.mount('#app');