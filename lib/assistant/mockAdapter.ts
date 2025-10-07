/* eslint-disable @typescript-eslint/no-explicit-any */
// Mock Chat Adapter for @assistant-ui/react
// Simulates streaming responses based on keyword detection

export interface MockMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

export interface MockChatAdapterOptions {
  llmChoice?: "openai" | "anthropic" | "mistral" | "local";
  onAppGenerated?: (appType: "calorie-counter" | "ai-tutor") => void;
}

export class MockChatAdapter {
  private messages: MockMessage[] = [];
  private llmChoice: string;
  private onAppGenerated?: (appType: "calorie-counter" | "ai-tutor") => void;

  constructor(options: MockChatAdapterOptions = {}) {
    this.llmChoice = options.llmChoice || "openai";
    this.onAppGenerated = options.onAppGenerated;
  }

  setLLM(choice: string) {
    this.llmChoice = choice;
  }

  async *streamResponse(userMessage: string): AsyncGenerator<string> {
    // Detect keywords and generate appropriate responses
    const lowerMsg = userMessage.toLowerCase();

    let response = "";
    let appType: "calorie-counter" | "ai-tutor" | null = null;

    if (
      lowerMsg.includes("калори") ||
      lowerMsg.includes("calori") ||
      lowerMsg.includes("еда") ||
      lowerMsg.includes("food") ||
      lowerMsg.includes("фотка") ||
      lowerMsg.includes("photo")
    ) {
      response = this.getCalorieResponse();
      appType = "calorie-counter";
    } else if (
      lowerMsg.includes("тьютор") ||
      lowerMsg.includes("tutor") ||
      lowerMsg.includes("английс") ||
      lowerMsg.includes("english") ||
      lowerMsg.includes("карточ") ||
      lowerMsg.includes("flashcard")
    ) {
      response = this.getTutorResponse();
      appType = "ai-tutor";
    } else {
      response = this.getGenericResponse();
    }

    // Stream character by character
    for (let i = 0; i < response.length; i++) {
      yield response[i];
      await new Promise((resolve) => setTimeout(resolve, 15));
    }

    // Trigger app generation after response completes
    if (appType && this.onAppGenerated) {
      setTimeout(() => {
        this.onAppGenerated!(appType);
      }, 300);
    }
  }

  private getCalorieResponse(): string {
    const responses: Record<string, string> = {
      openai:
        "Принято! Генерирую черновой прототип 'Счётчик калорий'. Приложение будет фотографировать еду и автоматически считать калории, белки, жиры и углеводы. Добавляю в вашу коллекцию...",
      anthropic:
        "Отличная идея. Создаю приложение для подсчёта калорий с AI-распознаванием еды по фото. Включу дневник питания и макронутриенты. Готово.",
      mistral:
        "OK. Делаю Calorie Counter: камера → распознавание → подсчёт КБЖУ. Добавлено.",
      local:
        "Понял. Генерирую счётчик калорий с Vision API. Будет сканирование еды и статистика.",
    };

    return (
      responses[this.llmChoice] ||
      "Принято. Генерирую черновой прототип 'Счётчик калорий'…"
    );
  }

  private getTutorResponse(): string {
    const responses: Record<string, string> = {
      openai:
        "Отлично! Создаю AI-тьютора по английскому языку. Включу флэш-карточки с прогрессом, дискуссионные темы для практики и подборку топиков разных уровней. Приложение добавлено в студию.",
      anthropic:
        "Прекрасно. Собираю ИИ-тьютора: флэш-карточки для запоминания, живые дискуссии и тематические модули. Всё интерактивное, с отслеживанием прогресса. Готово.",
      mistral:
        "Понял. AI English Tutor: flashcards, discussions, topics by level. Done.",
      local:
        "Ок. Генерирую тьютора: карточки, обсуждения, топики. Добавлен в коллекцию.",
    };

    return (
      responses[this.llmChoice] ||
      "Отлично! Создаю AI-тьютора по английскому языку..."
    );
  }

  private getGenericResponse(): string {
    const responses: Record<string, string> = {
      openai:
        "Я могу помочь вам создать любое приложение. Попробуйте описать, что вам нужно, или выберите один из готовых шаблонов ниже.",
      anthropic:
        "Интересная задача. Чтобы я мог создать прототип, опишите детальнее: какие функции нужны, кто будет пользователем, и какие данные будут обрабатываться?",
      mistral:
        "Understood. Describe your app idea with details: features, users, data.",
      local:
        "Понял. Нужно больше информации. Какие экраны и функции нужны?",
    };

    return (
      responses[this.llmChoice] ||
      "Я готов помочь создать приложение. Расскажите подробнее о вашей идее."
    );
  }

  getMessages(): MockMessage[] {
    return this.messages;
  }

  addMessage(message: Omit<MockMessage, "id" | "createdAt">): void {
    this.messages.push({
      ...message,
      id: `msg-${Date.now()}-${Math.random()}`,
      createdAt: new Date(),
    });
  }

  clearMessages(): void {
    this.messages = [];
  }
}


