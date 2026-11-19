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
# Vendas totais agrupadas por Categoria
vendas_por_categoria = df.groupby("categoria")["total_venda"].sum()

plt.figure(figsize=(8, 5))
vendas_por_categoria.plot(kind="bar", color="royalblue", edgecolor="black")
plt.title("Total de Vendas por Categoria")
plt.xlabel("Categoria")
plt.ylabel("Faturamento (R$)")
plt.xticks(rotation=45)
plt.tight_layout()

# Exibir o gráfico
plt.show()
