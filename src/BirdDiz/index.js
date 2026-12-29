import { useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';
import styled from 'styled-components';

import { birdDiz } from '../data';

const Page = styled.main`
  box-sizing: border-box;
  min-height: 100%;
  padding: 2em;
  background: black;
  color: white;
  font-family: 'Courier New', Courier, monospace;

  h1 {
    margin: 0;
    font-size: 3em;
  }

  h2 {
    margin: 1.5em 0 0.5em;
    font-size: 1em;
    text-transform: uppercase;
    color: #cc9aa3;
  }

  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  a {
    display: block;
    padding: 0.4em 0;
    color: white;
  }

  a:hover {
    color: #cc9aa3;
  }
`;

const CitationList = () => {
  const sections = [...new Set(birdDiz.citations.map(citation => citation.section))];

  return (<Page>
    <h1>Bird/Diz</h1>
    {
      sections.map(section => <section key={section}>
        <h2>{section}</h2>
        <ul>
          {
            birdDiz.citations.filter(citation => citation.section === section).map(({id, title}) => (
              <li key={id}><a href={`/${id}`}>{`${id}. ${title}`}</a></li>
            ))
          }
        </ul>
      </section>)
    }
  </Page>);
}

const Citation = ({ id }) => {
  const citation = birdDiz.citations.find(item => String(item.id) === id);

  useEffect(() => {
    // replace() keeps the back button from bouncing readers to the video again.
    if (citation) {
      window.location.replace(citation.url);
    }
  }, [citation]);

  return citation ? null : <CitationList />;
}

const BirdDiz = () => {
  useEffect(() => {
    document.title = 'Bird/Diz | Warren C. Longmire';
  }, []);

  return (<Switch>
    <Route exact path="/:id" render={({ match }) => <Citation id={match.params.id} />} />
    <Route component={CitationList} />
  </Switch>);
}

export default BirdDiz;
