import streamlit as st
import google.generativeai as genai

# Configuração da página
st.set_page_config(page_title="H Mais Brasil - Auditoria de Documentos", layout="wide")

st.title("H Mais Brasil - Análise de Documentos com IA")
st.write("Bem-vindo ao MVP de Auditoria. Faça o upload de um documento para começar.")

# Configuração do Gemini
API_KEY = "AIzaSyDEpPEfoe1gdgLHI9QBgjz04JJ3hH_XKj4"
genai.configure(api_key=API_KEY)

# Prompt do Sistema
SYSTEM_PROMPT = """Você é um Auditor Sênior da H Mais Brasil. Analise este documento em busca de erros, riscos ou inconsistências. Responda em formato de tabela Markdown e depois faça um resumo executivo."""

def analyze_document(file):
    """Envia o arquivo para o Gemini 1.5 Flash e retorna a análise."""
    model = genai.GenerativeModel('gemini-1.5-flash')

    # Prepara o conteúdo para o Gemini
    file_bytes = file.read()
    mime_type = file.type

    response = model.generate_content([
        SYSTEM_PROMPT,
        {"mime_type": mime_type, "data": file_bytes}
    ])

    return response.text

# Upload de arquivos
uploaded_file = st.file_uploader("Escolha um arquivo (PDF, JPG, PNG)", type=["pdf", "jpg", "png", "jpeg"])

if uploaded_file is not None:
    st.info(f"Arquivo '{uploaded_file.name}' carregado com sucesso!")

    if st.button("Executar Análise de Auditoria"):
        with st.spinner("O Auditor IA está analisando o documento..."):
            try:
                # Chama a função de análise
                analysis_result = analyze_document(uploaded_file)

                st.subheader("Resultado da Auditoria")
                st.markdown(analysis_result)

            except Exception as e:
                st.error(f"Erro ao processar o documento: {e}")
                st.write("Verifique se a chave de API é válida e se o arquivo está no formato correto.")
