from typing import List, AsyncGenerator
from langchain_openai import ChatOpenAI
from langchain.schema import Document, HumanMessage, AIMessage, SystemMessage
from app.models import ChatResponse, Source, ChatMessage
from app.config import settings

SYSTEM_PROMPT = """You are a helpful assistant that answers questions based on the provided document context.
Always cite your sources. If the answer is not in the context, say so clearly.
Be concise and accurate."""


class LLMService:
    def __init__(self):
        self.llm = ChatOpenAI(
            model="gpt-4o",
            api_key=settings.OPENAI_API_KEY,
            temperature=0.1,
            streaming=True,
        )

    def _build_messages(self, question: str, context_docs: List[Document], history: List[ChatMessage]):
        context = "\n\n".join(
            f"[Source: {d.metadata.get('filename', 'unknown')}, chunk {i+1}]\n{d.page_content}"
            for i, d in enumerate(context_docs)
        )
        messages = [SystemMessage(content=SYSTEM_PROMPT)]
        messages.append(SystemMessage(content=f"Context:\n{context}"))
        for msg in history[-6:]:  # keep last 3 turns
            if msg.role == "user":
                messages.append(HumanMessage(content=msg.content))
            else:
                messages.append(AIMessage(content=msg.content))
        messages.append(HumanMessage(content=question))
        return messages

    async def generate(self, question: str, context_docs: List[Document], history: List[ChatMessage]) -> ChatResponse:
        messages = self._build_messages(question, context_docs, history)
        response = await self.llm.ainvoke(messages)
        sources = [
            Source(
                document=d.metadata.get("filename", "unknown"),
                page=d.metadata.get("page"),
                excerpt=d.page_content[:200],
            )
            for d in context_docs
        ]
        return ChatResponse(answer=response.content, sources=sources, session_id="")

    async def stream(self, question: str, context_docs: List[Document], history: List[ChatMessage]) -> AsyncGenerator[str, None]:
        messages = self._build_messages(question, context_docs, history)
        async for chunk in self.llm.astream(messages):
            if chunk.content:
                yield chunk.content
