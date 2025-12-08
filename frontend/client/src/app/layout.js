import './globals.css';
import { ReduxProvider } from './components/ReduxProvider';
import Header from './components/Header';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <Header />
          {children}</ReduxProvider>
      </body>
    </html>
  );
}
