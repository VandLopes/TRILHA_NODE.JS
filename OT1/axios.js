import axios from 'axios';
import chalk from 'chalk';

const apiKey = '4947a1d2';

const filme = 'Interstellar';

const url = `http://www.omdbapi.com/?t=${filme}&apikey=${apiKey}`;

axios.get(url)
  .then(response => {

    console.log('Título:', response.data.Title);
    console.log('Ano:', response.data.Year);
    console.log('Gênero:', response.data.Genre);
    console.log('Nota IMDb:', response.data.imdbRating);

  })
  .catch(error => {
    console.log(chalk.red('Erro:', error.message));
  });