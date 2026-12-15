import { hydrateRoot } from 'react-dom/client';
import ErrorBoundary from '../../components/shared/ErrorBoundary';
import { App } from './App';
import { initialData } from './data';
import '../../styles/theme.css';
import './wiki.css';

initialData().then(props => {
  hydrateRoot(document.getElementById('root')!, <ErrorBoundary><App {...props} /></ErrorBoundary>);
}).catch(() => {
  // 첫 요청 실패 시에도 이미 받은 HTML과 일반 링크는 그대로 사용할 수 있다.
  document.getElementById('load-error')!.hidden = false;
});
