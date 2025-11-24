import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { StockAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeStockTrend = async (symbol: string): Promise<StockAnalysis> => {
  const prompt = `
    "${symbol}" 주식에 대한 최신 시장 데이터를 검색하고 향후 추세를 분석해주세요.
    
    다음 정보를 반드시 포함하여 포괄적으로 분석해야 합니다:
    1. 현재 주가 및 최근 등락률 (실시간 검색 데이터 기반)
    2. 최근 주요 뉴스 및 이슈 (호재/악재)
    3. 기술적 분석 지표 (가능한 경우 이동평균선, RSI 등 검색된 정보 기반)
    4. 월스트리트 또는 전문가들의 목표 주가 및 의견 종합

    보고서는 다음 마크다운 형식을 따르세요:
    
    # ${symbol} 분석 보고서

    ## 1. 시장 데이터 요약
    - **현재가**: (검색된 가격 기입)
    - **시장 상황**: (검색된 정보 요약)

    ## 2. 주요 이슈 및 뉴스
    - (최신 뉴스 요약)

    ## 3. 기술적/펀더멘털 분석
    - (차트 동향 및 재무 건전성 분석)

    ## 4. 향후 전망 (Trend Outlook)
    - **단기 전망**: (상승/하락/횡보 예상)
    - **장기 전망**: (성장 가능성)
    - **투자 의견**: (매수/매도/보류 - 전문가 의견 종합)
    
    마지막에 전체적인 추세를 한 단어로 요약해주세요 (UP, DOWN, NEUTRAL 중 하나).
    형식: "SUMMARY_TREND: UP"
  `;

  try {
    // Gemini 2.5 with Google Search Grounding
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Enable Google Search
        temperature: 0.3, // Low temperature for factual grounding
      }
    });

    const text = response.text || "분석 결과를 생성할 수 없습니다.";
    
    // Extract trend from the specific marker we asked for
    let trend: 'UP' | 'DOWN' | 'NEUTRAL' = 'NEUTRAL';
    if (text.includes("SUMMARY_TREND: UP")) trend = 'UP';
    else if (text.includes("SUMMARY_TREND: DOWN")) trend = 'DOWN';

    // Remove the marker line from display text
    const cleanMarkdown = text.replace(/SUMMARY_TREND: (UP|DOWN|NEUTRAL)/g, '').trim();

    // Extract sources if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks
      ?.map((chunk: any) => chunk.web ? { uri: chunk.web.uri, title: chunk.web.title } : null)
      .filter(Boolean) || [];

    return {
      symbol: symbol,
      trend: trend,
      rawMarkdown: cleanMarkdown,
      sources: sources as any[],
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("주식 정보를 불러오는 중 오류가 발생했습니다. 종목명을 확인해주세요.");
  }
};