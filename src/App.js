import { Redirect, Route } from 'react-router-dom';

import Source from './utils/Source';

import BirdDiz from './BirdDiz';
import OpenSource from './OpenSource';

import data from './data';

import './App.css';

import { Container } from './styles';

// One deployment serves both projects, and the address decides which one shows:
// birddiz.alongmirewriter.com is Bird/Diz, and everything else is Open Source.
const isBirdDiz = window.location.hostname.startsWith('birddiz.');

// The old alongmirewriter.com paths are printed as QR codes in published books, so they
// must always work. vercel.json redirects them, but it only matches lowercase paths with
// no trailing slash. This catches the rest, such as /OpenSource/footnote/12/.
const oldBookLink = (pathname) => {
  const match = pathname.match(/^\/(opensource|birddiz)(?:\/(.*?))?\/*$/i);

  if (!match) {
    return null;
  }

  const [, project, page = ''] = match;

  if (project.toLowerCase() === 'birddiz') {
    return `https://birddiz.alongmirewriter.com/${page}`;
  }

  return page
    ? `https://opensource.alongmirewriter.com/${page}`
    : 'https://radiatorpress.org/product/open-source-by-warren-longmire/';
}

function App() {
  const newAddress = oldBookLink(window.location.pathname);

  if (newAddress) {
    window.location.replace(newAddress);
    return null;
  }

  if (isBirdDiz) {
    return <BirdDiz />;
  }

  const sources = data.map(src => {
    return (new Source(src));
  });

  return (<Container>
    <Route exact path="/">
      <Redirect to="/footnote/1" />
    </Route>

    {
      sources.map(src => <Route key={src.id} path={src.getRoute()} render={
        () => {
          if (src.isGrid) {
            return(<OpenSource src={src}/>);
          } else {
            window.location.href = `${src.getURL()}`
          }
        }
      } />)
    }
  </Container>);
}

export default App;
