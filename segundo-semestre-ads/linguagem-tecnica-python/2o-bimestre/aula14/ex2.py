import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from pathlib import Path

# 1. Localização do arquivo Excel
# Usamos Path(__file__).parent para garantir que o script encontre a planilha
# independentemente de onde o terminal foi aberto.
caminho_arquivo = Path(__file__).parent / "vendas (2).xlsx"

# 2. Carregar a planilha Excel com Pandas
df = pd.read_excel(caminho_arquivo)

# 3. Visualizar as primeiras linhas e informações gerais
print("===== VISUALIZAÇÃO DOS DADOS (HEAD) =====")
print(df.head())

print("\n===== INFORMAÇÕES DA TABELA =====")
print(df.info())

# 4. Exemplo de cálculo com NumPy / Pandas: Faturamento Total por Venda
# (quantidade * preco_unitario)
df["total_venda"] = df["quantidade"] * df["preco_unitario"]

print("\n===== RESUMO ESTATÍSTICO =====")
print(df[["quantidade", "preco_unitario", "total_venda"]].describe())

# 5. Exemplo de Gráfico simples com Matplotlib
# Agrupa por vendedor, soma e já ordena do maior para o menor!
vendas_por_vendedor = df.groupby("vendedor")["total_venda"].sum().sort_values(ascending=False)

plt.figure(figsize=(8, 5))
vendas_por_vendedor.plot(kind="bar", color="forestgreen", edgecolor="black")
plt.title("Ranking de Vendas por Vendedor")
plt.xlabel("Vendedor")
plt.ylabel("Faturamento (R$)")
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# Exibir o gráfico
plt.show()
