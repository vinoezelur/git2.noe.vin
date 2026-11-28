import '../styles/global.css';
import '../styles/admonition.module.css';
import '../styles/footnotes.module.css';
import { ThemeProvider } from '../components/theme-provider';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}