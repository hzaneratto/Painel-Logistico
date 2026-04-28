from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
import random

app = Flask(__name__)
app.config['TEMPLATES_AUTO_RELOAD'] = True  # <-- ADICIONE ESTA LINHA AQUI
CORS(app)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/kpis', methods=['GET'])
def obter_kpis():
    # Pega a cidade que o JS está focando
    cidade_filtro = request.args.get('cidade')

    # Fator de redução: se for uma cidade específica, diminui os números globalmente
    fator = 0.2 if cidade_filtro else 1.0

    # 1. KPIs Falsos
    resultado_kpis = {
        "quantidade_entregas": int(random.randint(15000, 18000) * fator),
        "entregues_hoje": int(random.randint(800, 1200) * fator),
        "em_transito": int(random.randint(3000, 4500) * fator),
        "entregas_agendadas": int(random.randint(1000, 2000) * fator),
        "total_agendas_hoje": int(random.randint(300, 600) * fator),
        "agendas_hoje_concluidas": int(random.randint(100, 250) * fator)
    }

    # 2. Cidades e Locais (Sempre focado nas tops para o mapa ficar bonito)
    resultados_cidades = [
        {"cidade": "SÃO PAULO", "uf": "SP", "qtd": int(random.randint(5000, 7000) * fator)},
        {"cidade": "RIO DE JANEIRO", "uf": "RJ", "qtd": int(random.randint(3000, 4000) * fator)},
        {"cidade": "BELO HORIZONTE", "uf": "MG", "qtd": int(random.randint(2000, 2800) * fator)},
        {"cidade": "CURITIBA", "uf": "PR", "qtd": int(random.randint(1000, 1800) * fator)},
        {"cidade": "SALVADOR", "uf": "BA", "qtd": int(random.randint(500, 900) * fator)}
    ]

    # Prepara o formato pro mapa
    resultados_ufs = [{"uf": c["uf"], "qtd": c["qtd"]} for c in resultados_cidades]

    # 3. Linha do Tempo (Gerando meses de 1 a 12)
    resultados_linha = []
    for i in range(1, 13):
        resultados_linha.append({
            "mes_num": i,
            "qtd_entregue": int(random.randint(500, 1500) * fator),
            "qtd_transito": int(random.randint(200, 500) * fator)
        })

    return jsonify({
        "kpis": resultado_kpis,
        "cidades": resultados_cidades, 
        "locais": resultados_ufs,       
        "linha_tempo": resultados_linha 
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)