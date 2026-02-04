import streamlit as st
import google.generativeai as genai
import os

# 1. Configuração da API Key (Hardcoded como solicitado)
API_KEY = "AIzaSyDEpPEfoe1gdgLHI9QBgjz04JJ3hH_XKj4"
genai.configure(api_key=API_KEY)

# 2. Configuração do Modelo e Prompt do Sistema
MODEL_NAME = "gemini-1.5-flash"
SYSTEM_PROMPT = "Você é um Auditor Sênior da H Mais Brasil. Analise este documento em busca de erros, riscos ou inconsistências. Responda em formato de tabela Markdown e depois faça um resumo executivo."

def process_document(uploaded_file):
    """
    Envia o arquivo para o Gemini 1.5 Flash e retorna a análise.
    O Gemini 1.5 Flash suporta múltiplos formatos, incluindo PDF e Imagens.
    Utilizamos 'system_instruction' para garantir que o modelo siga o comportamento de Auditor.
    """
    model = genai.GenerativeModel(
        model_name=MODEL_NAME,
        system_instruction=SYSTEM_PROMPT
    )

    # Lê os bytes do arquivo e identifica o tipo MIME
    file_bytes = uploaded_file.read()
    mime_type = uploaded_file.type

    # Prepara a mensagem para a IA contendo o arquivo
    response = model.generate_content([
        {"mime_type": mime_type, "data": file_bytes}
    ])

    return response.text

# 3. Interface Web com Streamlit
st.set_page_config(
    page_title="H Mais Brasil - MVP Auditoria IA",
    page_icon="🔍",
    layout="centered"
)

# Estilização básica e Título
st.title("🔍 H Mais Brasil: Auditoria de Documentos")
st.subheader("MVP de Análise Automatizada com IA")

st.markdown("""
Esta ferramenta utiliza o modelo **Gemini 1.5 Flash** para identificar riscos, erros e inconsistências em documentos.
""")

# Componente de Upload
uploaded_file = st.file_uploader(
    "Faça o upload do documento (PDF, JPG ou PNG)",
    type=["pdf", "jpg", "png", "jpeg"],
    help="O arquivo será processado pela IA da Google."
)

if uploaded_file:
    # Mostra detalhes do arquivo
    st.info(f"Arquivo selecionado: **{uploaded_file.name}** ({uploaded_file.size / 1024:.1f} KB)")

    # Botão de ação
    if st.button("Executar Análise de Auditoria"):
        with st.spinner("Analisando documento... Por favor, aguarde."):
            try:
                # Executa a análise
                analise_resultado = process_document(uploaded_file)

                # Exibe o resultado
                st.success("Análise concluída!")
                st.divider()
                st.markdown("### 📋 Relatório de Auditoria")
                st.markdown(analise_resultado)

            except Exception as e:
                st.error(f"Ocorreu um erro durante o processamento: {e}")
                st.warning("Certifique-se de que a conexão com a API está ativa e o arquivo é legível.")

# Rodapé Informativo
st.divider()
st.caption("© 2024 H Mais Brasil - Especialista em Auditoria Documental")
