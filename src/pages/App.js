
import { useEffect, useState } from 'react';
import gitLogo from '../assets/github.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo';
import { api } from '../services/api';

import { Container } from './styles';

function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);


  const handleSearchRepo = async () => {

    const { data } = await api.get(`${currentRepo}&per_page=1`)

    if (data.items[0].id) {

      const isExist = repos.find(repo => repo.id === data.items[0].id);

      if (!isExist) {
        setRepos(prev => [...prev, ...data.items]);
        setCurrentRepo('')
        return
      }

    }
    alert('Not found or already listed')

  }

  const handleRemoveRepo = (id) => {
    console.log('Removendo registro', id);
    setRepos(repos.filter(repo => repo.id !== id))

    // utilizar filter.
  }
  useEffect(() => console.log(repos),[repos])


  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="github logo" />
      <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value)} />
      <Button onClick={handleSearchRepo} />
      {repos.map(repo => <ItemRepo handleRemoveRepo={handleRemoveRepo} repo={repo} />)}
    </Container>
  );
}

export default App;
