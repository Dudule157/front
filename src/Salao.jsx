import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";
import { IconButton, InputAdornment } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
function Salao() {
// Estado que armazena os dados vindos do backend
const [servico, setSalao] = useState([]);
// Estado para armazenar o texto digitado na busca
const [busca, setBusca] = useState("");
// useEffect executa quando o componente carrega
// Faz a requisição para o Spring Boot
useEffect(() => {
fetch("http://localhost:8080/api/salao")
.then((res) => res.json())
.then((data) => setSalao(data));
}, []);
// Filtro de busca pelo nome do pet
const servicoFiltrados = servico.filter((servico) =>
servico.nome.toLowerCase().includes(busca.toLowerCase())
);

// Definição das colunas da DataGrid
const columns = [
{ field: "id", headerName: "Id", flex: 1 },
{ field: "nome", headerName: "Nome", flex: 2 },
{ field: "duracao", headerName: "Duracao", flex: 2 },
{ field: "preco", headerName: "Preco", flex: 2 },
];
return (
<Container>
{/* Título da página */}
<Typography variant="h4" sx={{ mt: 4 }}>
Lista de Serviços
</Typography>
{/* Campo de busca */}
{/* Campo de busca */}
<TextField
  label="Buscar por nome"
  variant="outlined"
  fullWidth
  sx={{ my: 2 }}
  value={busca} // 👈 PASSO 2 (campo controlado)
  onChange={(e) => setBusca(e.target.value)}
  InputProps={{
    endAdornment: busca && (
      <InputAdornment position="end">
        <IconButton onClick={() => setBusca("")} edge="end">
          <ClearIcon />
        </IconButton>
      </InputAdornment>
    ),
  }} // 👈 PASSO 3 (botão de limpar)
/>
{/* Paper cria efeito de cartão na tabela */}
<Paper sx={{ height: 400 }}>
<DataGrid
rows={servicoFiltrados} // Dados exibidos
columns={columns} // Colunas configuradas
pageSize={5} // Quantidade de linhas por página
rowsPerPageOptions={[5, 10]} // Opções de paginação
getRowId={(row) => row.id} // Define o ID único de cada linha
/>
</Paper>
</Container>
);
}
export default Salao;