# Qwen3: Think Deeper, Act Faster · 原文全文（Original Full Text）

> **原文链接**：[https://qwenlm.github.io/blog/qwen3/](https://qwenlm.github.io/blog/qwen3/)
>
> **说明**：完整保留英文原文以便中英对照核查；中文精编见 [[tab:digest|精华摘要]] 与 [[tab:transcript|精编全文]]。

QWEN CHAT
GitHub
Hugging Face
ModelScope
Kaggle
DEMO
DISCORD

## Introduction#

Today, we are excited to announce the release of Qwen3, the latest addition to the Qwen family of large language models. Our flagship model, Qwen3-235B-A22B, achieves competitive results in benchmark evaluations of coding, math, general capabilities, etc., when compared to other top-tier models such as DeepSeek-R1, o1, o3-mini, Grok-3, and Gemini-2.5-Pro. Additionally, the small MoE model, Qwen3-30B-A3B, outcompetes QwQ-32B with 10 times of activated parameters, and even a tiny model like Qwen3-4B can rival the performance of Qwen2.5-72B-Instruct.

> **译**：今天，我们很高兴地宣布发布 Qwen3，这是 Qwen 大语言模型家族的最新成员。我们的旗舰模型 Qwen3-235B-A22B 在编码、数学、通用能力等基准评测中，与 DeepSeek-R1、o1、o3-mini、Grok-3 和 Gemini-2.5-Pro 等其他顶尖模型相比取得了具有竞争力的结果。此外，小型 MoE 模型 Qwen3-30B-A3B 的激活参数量仅为 QwQ-32B 的十分之一，却能超越对方，甚至像 Qwen3-4B 这样的小型模型也能媲美 Qwen2.5-72B-Instruct 的性能。

We are open-weighting two MoE models: Qwen3-235B-A22B, a large model with 235 billion total parameters and 22 billion activated parameters, and Qwen3-30B-A3B, a smaller MoE model with 30 billion total parameters and 3 billion activated parameters. Additionally, six dense models are also open-weighted, including Qwen3-32B, Qwen3-14B, Qwen3-8B, Qwen3-4B, Qwen3-1.7B, and Qwen3-0.6B, under Apache 2.0 license.

> **译**：我们开源了两个 MoE 模型：Qwen3-235B-A22B（总参数量 2350 亿、激活参数量 220 亿的大型模型）和 Qwen3-30B-A3B（总参数量 300 亿、激活参数量 30 亿的小型 MoE 模型）。此外，还根据 Apache 2.0 许可证开源了六个稠密（dense）模型，包括 Qwen3-32B、Qwen3-14B、Qwen3-8B、Qwen3-4B、Qwen3-1.7B 和 Qwen3-0.6B。

ModelsLayersHeads (Q / KV)Tie EmbeddingContext Length

> **译**：模型层数、注意力头数（Q / KV）、权重绑定、上下文长度

Qwen3-0.6B2816 / 8Yes32K

Qwen3-1.7B2816 / 8Yes32K

Qwen3-4B3632 / 8Yes32K

Qwen3-8B3632 / 8No128K

Qwen3-14B4040 / 8No128K

Qwen3-32B6464 / 8No128K

ModelsLayersHeads (Q / KV)# Experts (Total / Activated)Context Length

> **译**：模型层数、注意力头数（Q / KV）、专家数量（总数 / 激活数）、上下文长度

Qwen3-30B-A3B4832 / 4128 / 8128K

Qwen3-235B-A22B9464 / 4128 / 8128K

The post-trained models, such as Qwen3-30B-A3B, along with their pre-trained counterparts (e.g., Qwen3-30B-A3B-Base), are now available on platforms like Hugging Face, ModelScope, and Kaggle. For deployment, we recommend using frameworks like SGLang and vLLM. For local usage, tools such as Ollama, LMStudio, MLX, llama.cpp, and KTransformers are highly recommended. These options ensure that users can easily integrate Qwen3 into their workflows, whether in research, development, or production environments.

> **译**：后训练模型（如 Qwen3-30B-A3B）及其预训练对应版本（如 Qwen3-30B-A3B-Base）现已在 Hugging Face、ModelScope 和 Kaggle 等平台上架。在部署方面，我们推荐使用 SGLang 和 vLLM 等框架；在本地使用方面，强烈推荐 Ollama、LMStudio、MLX、llama.cpp 和 KTransformers 等工具。这些选择确保用户无论是在研究、开发还是生产环境中，都能轻松将 Qwen3 集成到他们的工作流中。

We believe that the release and open-sourcing of Qwen3 will significantly advance the research and development of large foundation models. Our goal is to empower researchers, developers, and organizations around the world to build innovative solutions using these cutting-edge models.

> **译**：我们相信，Qwen3 的发布与开源将显著推动大基础模型的研究与发展。我们的目标是赋能全球的研究人员、开发者和组织，利用这些前沿模型构建创新解决方案。

Feel free to try Qwen3 out in Qwen Chat Web (chat.qwen.ai) and mobile APP!

> **译**：欢迎前往 Qwen Chat 网页端（chat.qwen.ai）和移动端 App 体验 Qwen3！

## Key Features#

- Hybrid Thinking ModesQwen3 models introduce a hybrid approach to problem-solving. They support two modes:

- Thinking Mode: In this mode, the model takes time to reason step by step before delivering the final answer. This is ideal for complex problems that require deeper thought.
- Non-Thinking Mode: Here, the model provides quick, near-instant responses, suitable for simpler questions where speed is more important than depth.This flexibility allows users to control how much “thinking” the model performs based on the task at hand. For example, harder problems can be tackled with extended reasoning, while easier ones can be answered directly without delay. Crucially, the integration of these two modes greatly enhances the model’s ability to implement stable and efficient thinking budget control. As demonstrated above, Qwen3 exhibits scalable and smooth performance improvements that are directly correlated with the computational reasoning budget allocated. This design enables users to configure task-specific budgets with greater ease, achieving a more optimal balance between cost efficiency and inference quality.

- Multilingual SupportQwen3 models are supporting 119 languages and dialects. This extensive multilingual capability opens up new possibilities for international applications, enabling users worldwide to benefit from the power of these models.

Language FamilyLanguages & Dialects

> **译**：语言家族、语言与方言

Indo-EuropeanEnglish, French, Portuguese, German, Romanian, Swedish, Danish, Bulgarian, Russian, Czech, Greek, Ukrainian, Spanish, Dutch, Slovak, Croatian, Polish, Lithuanian, Norwegian Bokmål, Norwegian Nynorsk, Persian, Slovenian, Gujarati, Latvian, Italian, Occitan, Nepali, Marathi, Belarusian, Serbian, Luxembourgish, Venetian, Assamese, Welsh, Silesian, Asturian, Chhattisgarhi, Awadhi, Maithili, Bhojpuri, Sindhi, Irish, Faroese, Hindi, Punjabi, Bengali, Oriya, Tajik, Eastern Yiddish, Lombard, Ligurian, Sicilian, Friulian, Sardinian, Galician, Catalan, Icelandic, Tosk Albanian, Limburgish, Dari, Afrikaans, Macedonian, Sinhala, Urdu, Magahi, Bosnian, Armenian

> **译**：印欧语系：英语、法语、葡萄牙语、德语、罗马尼亚语、瑞典语、丹麦语、保加利亚语、俄语、捷克语、希腊语、乌克兰语、西班牙语、荷兰语、斯洛伐克语、克罗地亚语、波兰语、立陶宛语、书面挪威语、新挪威语、波斯语、斯洛文尼亚语、古吉拉特语、拉脱维亚语、意大利语、奥克语、尼泊尔语、马拉地语、白俄罗斯语、塞尔维亚语、卢森堡语、威尼斯语、阿萨姆语、威尔士语、西里西亚语、阿斯图里亚斯语、切蒂斯戈尔语、阿瓦德语、迈蒂利语、博杰普尔语、信德语、爱尔兰语、法罗语、印地语、旁遮普语、孟加拉语、奥里亚语、塔吉克语、东意第绪语、伦巴第语、利古里亚语、西西里语、弗 Friulian、撒丁语、加利西亚语、加泰罗尼亚语、冰岛语、托斯k阿尔巴尼亚语、林堡语、达利语、南非语、马其顿语、僧伽罗语、乌尔都语、摩加比语、波斯尼亚语、亚美尼亚语

Sino-TibetanChinese (Simplified Chinese, Traditional Chinese, Cantonese), Burmese

> **译**：汉藏语系：汉语（简体中文、繁体中文、粤语）、缅甸语

Afro-AsiaticArabic (Standard, Najdi, Levantine, Egyptian, Moroccan, Mesopotamian, Ta’izzi-Adeni, Tunisian), Hebrew, Maltese

> **译**：亚非语系：阿拉伯语（标准阿拉伯语、纳季德方言、黎凡特方言、埃及方言、摩洛哥方言、美索不达米亚方言、塔伊兹-亚丁方言、突尼斯方言）、希伯来语、马耳他语

AustronesianIndonesian, Malay, Tagalog, Cebuano, Javanese, Sundanese, Minangkabau, Balinese, Banjar, Pangasinan, Iloko, Waray (Philippines)

> **译**：南岛语系：印度尼西亚语、马来语、他加禄语、宿务语、爪哇语、巽他语、米南卡保语、巴厘语、班贾尔语、邦阿西南语、伊洛卡诺语、瓦瑞语（菲律宾）

DravidianTamil, Telugu, Kannada, Malayalam

> **译**：达罗毗荼语系：泰米尔语、泰卢固语、卡纳达语、马拉雅拉姆语

TurkicTurkish, North Azerbaijani, Northern Uzbek, Kazakh, Bashkir, Tatar

> **译**：突厥语系：土耳其语、北阿塞拜疆语、北乌兹别克语、哈萨克语、巴什基尔语、塔塔尔语

Tai-KadaiThai, Lao

> **译**：壮侗语系：泰语、老挝语

UralicFinnish, Estonian, Hungarian

> **译**：乌拉尔语系：芬兰语、爱沙尼亚语、匈牙利语

AustroasiaticVietnamese, Khmer

> **译**：南亚语系：越南语、高棉语

OtherJapanese, Korean, Georgian, Basque, Haitian, Papiamento, Kabuverdianu, Tok Pisin, Swahili

> **译**：其他：日语、韩语、格鲁吉亚语、巴斯克语、海地语、帕皮阿门托语、佛得角克里奥尔语、托克皮辛语、斯瓦希里语

- Improved Agentic CapabilitiesWe have optimized the Qwen3 models for coding and agentic capabilities, and also we have strengthened the support of MCP as well. Below we provide examples to show how Qwen3 thinks and interacts with the environment.

## Pre-training#

In terms of pretraining, the dataset for Qwen3 has been significantly expanded compared to Qwen2.5. While Qwen2.5 was pre-trained on 18 trillion tokens, Qwen3 uses nearly twice that amount, with approximately 36 trillion tokens covering 119 languages and dialects. To build this large dataset, we collected data not only from the web but also from PDF-like documents. We used Qwen2.5-VL to extract text from these documents and Qwen2.5 to improve the quality of the extracted content. To increase the amount of math and code data, we used Qwen2.5-Math and Qwen2.5-Coder to generate synthetic data. This includes textbooks, question-answer pairs, and code snippets.

> **译**：在预训练方面，Qwen3 的数据集相比 Qwen2.5 进行了显著扩充。Qwen2.5 的预训练数据量为 18 万亿 Token，而 Qwen3 则使用了近两倍的数据量，涵盖 119 种语言和方言，约有 36 万亿 Token。为了构建这个庞大的数据集，我们不仅从网络收集数据，还收集了类似 PDF 的文档。我们使用 Qwen2.5-VL 从这些文档中提取文本，并利用 Qwen2.5 提升提取内容的质量。为了增加数学和代码数据的规模，我们使用 Qwen2.5-Math 和 Qwen2.5-Coder 生成了合成数据，其中包括教科书、问答对以及代码片段。

The pre-training process consists of three stages. In the first stage (S1), the model was pretrained on over 30 trillion tokens with a context length of 4K tokens. This stage provided the model with basic language skills and general knowledge. In the second stage (S2), we improved the dataset by increasing the proportion of knowledge-intensive data, such as STEM, coding, and reasoning tasks. The model was then pretrained on an additional 5 trillion tokens. In the final stage, we used high-quality long-context data to extend the context length to 32K tokens. This ensures the model can handle longer inputs effectively.

> **译**：预训练过程包含三个阶段。在第一阶段（S1），模型在超过 30 万亿 Token 上进行预训练，上下文长度为 4K Token，这一阶段赋予了模型基本的语言技能和通识知识。在第二阶段（S2），我们通过提高 STEM、代码和推理等知识密集型数据的比例来优化数据集，并让模型在额外的 5 万亿 Token 上进行预训练。在最后阶段，我们使用高质量的长文本数据将上下文长度扩展到 32K Token，从而确保模型能够高效处理更长的输入。

Due to advancements in model architecture, increase in training data, and more effective training methods, the overall performance of Qwen3 dense base models matches that of Qwen2.5 base models with more parameters. For instance, Qwen3-1.7B/4B/8B/14B/32B-Base performs as well as Qwen2.5-3B/7B/14B/32B/72B-Base, respectively. Notably, in areas like STEM, coding, and reasoning, Qwen3 dense base models even outperform larger Qwen2.5 models. For Qwen3-MoE base models, they achieve similar performance to Qwen2.5 dense base models while using only 10% of the active parameters. This results in significant savings in both training and inference costs.

> **译**：由于模型架构的改进、训练数据的增加以及更高效的训练方法，Qwen3 稠密基础模型的整体性能可以匹敌参数量更多的一代 Qwen2.5 基础模型。例如，Qwen3-1.7B/4B/8B/14B/32B-Base 的表现分别与 Qwen2.5-3B/7B/14B/32B/72B-Base 相当。值得一提的是，在 STEM、代码和推理等领域，Qwen3 稠密基础模型甚至超越了体量更大的 Qwen2.5 模型。而对于 Qwen3-MoE 基础模型，它们在仅使用 10% 激活参数的情况下，便能达到与 Qwen2.5 稠密基础模型相似的性能，这在训练和推理成本上都带来了显著的节省。

## Post-training#

To develop the hybrid model capable of both step-by-step reasoning and rapid responses, we implemented a four-stage training pipeline. This pipeline includes: (1) long chain-of-thought (CoT) cold start, (2) reasoning-based reinforcement learning (RL), (3) thinking mode fusion, and (4) general RL.

> **译**：为了开发兼具逐步推理与极速直答能力的混合模型，我们实施了一个四阶段的训练流水线。该流水线包括：（1）长思维链（CoT）冷启动，（2）基于推理的强化学习（RL），（3）思考模式融合，以及（4）通用强化学习。

In the first stage, we fine-tuned the models using diverse long CoT data, covering various tasks and domains such as mathematics, coding, logical reasoning, and STEM problems. This process aimed to equip the model with fundamental reasoning abilities. The second stage focused on scaling up computational resources for RL, utilizing rule-based rewards to enhance the model’s exploration and exploitation capabilities.

> **译**：在第一阶段，我们使用涵盖数学、编程、逻辑推理和 STEM 问题等各种任务与领域的多元长 CoT 数据对模型进行了微调，旨在赋予模型基本的推理能力。第二阶段重点扩大强化学习的计算资源，利用基于规则的奖励机制来增强模型的探索和利用能力。

In the third stage, we integrated non-thinking capabilities into the thinking model by fine-tuning it on a combination of long CoT data and commonly used instruction-tuning data. This data was generated by the enhanced thinking model from the second stage, ensuring a seamless blend of reasoning and quick response capabilities. Finally, in the fourth stage, we applied RL across more than 20 general-domain tasks to further strengthen the model’s general capabilities and correct undesired behaviors. These tasks included instruction following, format following, and agent capabilities, etc.

> **译**：在第三阶段，我们将非思考能力整合进思考模型中，方法是将其在长 CoT 数据与常用指令微调数据的组合上进行微调。这些数据由第二阶段增强后的思考模型生成，从而确保了推理能力与快速响应能力的无缝融合。最后，在第四阶段，我们在 20 多个通用领域任务上应用了强化学习，进一步巩固模型的通用能力并纠正不良行为。这些任务包括指令遵循、格式遵循以及 Agent 能力等。

## Develop with Qwen3#

Below is a simple guide for you to use Qwen3 on different frameworks. First of all, we provide an standard example of using Qwen3-30B-A3B in Hugging Face transformers:

> **译**：以下是在不同框架上使用 Qwen3 的简单指南。首先，我们提供一个在 Hugging Face transformers 中使用 Qwen3-30B-A3B 的标准示例：

from modelscope import AutoModelForCausalLM, AutoTokenizer

> **译**：from modelscope import AutoModelForCausalLM, AutoTokenizer

model_name = "Qwen/Qwen3-30B-A3B"

> **译**：model_name = "Qwen/Qwen3-30B-A3B"

# load the tokenizer and the model
tokenizer = AutoTokenizer.from_pretrained(model_name)

> **译**：tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(

> **译**：model = AutoModelForCausalLM.from_pretrained(
model_name,
torch_dtype="auto",

> **译**：torch_dtype="auto",
device_map="auto"

> **译**：device_map="auto"
)

# prepare the model input
prompt = "Give me a short introduction to large language model."

> **译**：prompt = "请给我简要介绍一下大语言模型。"
messages = [
{"role": "user", "content": prompt}

> **译**：{"role": "user", "content": prompt}
]
text = tokenizer.apply_chat_template(

> **译**：text = tokenizer.apply_chat_template(
messages,
tokenize=False,

> **译**：tokenize=False,
add_generation_prompt=True,

> **译**：add_generation_prompt=True,
enable_thinking=True # Switch between thinking and non-thinking modes. Default is True.

> **译**：enable_thinking=True # 在思考模式与非思考模式之间切换。默认值为 True。
)
model_inputs = tokenizer([text], return_tensors="pt").to(model.device)

> **译**：model_inputs = tokenizer([text], return_tensors="pt").to(model.device)

# conduct text completion
generated_ids = model.generate(

> **译**：generated_ids = model.generate(
**model_inputs,
max_new_tokens=32768

> **译**：max_new_tokens=32768
)
output_ids = generated_ids[0][len(model_inputs.input_ids[0]):].tolist()

> **译**：output_ids = generated_ids[0][len(model_inputs.input_ids[0]):].tolist()

# parsing thinking content
try:
# rindex finding 151668 (</think>)
index = len(output_ids) - output_ids[::-1].index(151668)

> **译**：index = len(output_ids) - output_ids[::-1].index(151668)
except ValueError:

> **译**：except ValueError:
index = 0

thinking_content = tokenizer.decode(output_ids[:index], skip_special_tokens=True).strip("\n")

> **译**：thinking_content = tokenizer.decode(output_ids[:index], skip_special_tokens=True).strip("\n")
content = tokenizer.decode(output_ids[index:], skip_special_tokens=True).strip("\n")

> **译**：content = tokenizer.decode(output_ids[index:], skip_special_tokens=True).strip("\n")

print("thinking content:", thinking_content)

> **译**：print("思考内容：", thinking_content)
print("content:", content)

> **译**：print("内容：", content)

To disable thinking, you just need to make changes to the argument enable_thinking like the following:

> **译**：要禁用思考，只需按如下方式修改 enable_thinking 参数：

text = tokenizer.apply_chat_template(

> **译**：text = tokenizer.apply_chat_template(
messages,
tokenize=False,

> **译**：tokenize=False,
add_generation_prompt=True,

> **译**：add_generation_prompt=True,
enable_thinking=False # True is the default value for enable_thinking.

> **译**：enable_thinking=False # enable_thinking 的默认值为 True。
)

For deployment, you can use sglang>=0.4.6.post1 or vllm>=0.8.4 to create an OpenAI-compatible API endpoint:

> **译**：在部署方面，你可以使用 sglang>=0.4.6.post1 或 vllm>=0.8.4 来创建一个兼容 OpenAI 的 API 端点：

- SGLang:python -m sglang.launch_server --model-path Qwen/Qwen3-30B-A3B --reasoning-parser qwen3
- vLLM:vllm serve Qwen/Qwen3-30B-A3B --enable-reasoning --reasoning-parser deepseek_r1If you use it for local development, you can use ollama by running a simple command ollama run qwen3:30b-a3b to play with the model, or you can use LMStudio or llama.cpp and ktransformers to build locally.

### Advanced Usages#

We provide a soft switch mechanism that allows users to dynamically control the model’s behavior when enable_thinking=True. Specifically, you can add /think and /no_think to user prompts or system messages to switch the model’s thinking mode from turn to turn. The model will follow the most recent instruction in multi-turn conversations.

> **译**：我们提供了一种软开关机制，允许用户在 enable_thinking=True 时动态控制模型的行为。具体来说，你可以在用户提示词或系统消息中添加 /think 和 /no_think，以在多轮对话中逐轮切换模型的思考模式。模型将遵循多轮对话中的最新指令。

Here is an example of a multi-turn conversation:

> **译**：以下是一个多轮对话的示例：

from transformers import AutoModelForCausalLM, AutoTokenizer

> **译**：from transformers import AutoModelForCausalLM, AutoTokenizer

class QwenChatbot:

> **译**：class QwenChatbot:
def __init__(self, model_name="Qwen/Qwen3-30B-A3B"):

> **译**：def __init__(self, model_name="Qwen/Qwen3-30B-A3B"):
self.tokenizer = AutoTokenizer.from_pretrained(model_name)

> **译**：self.tokenizer = AutoTokenizer.from_pretrained(model_name)
self.model = AutoModelForCausalLM.from_pretrained(model_name)

> **译**：self.model = AutoModelForCausalLM.from_pretrained(model_name)
self.history = []

def generate_response(self, user_input):

> **译**：def generate_response(self, user_input):
messages = self.history + [{"role": "user", "content": user_input}]

> **译**：messages = self.history + [{"role": "user", "content": user_input}]

text = self.tokenizer.apply_chat_template(

> **译**：text = self.tokenizer.apply_chat_template(
messages,
tokenize=False,

> **译**：tokenize=False,
add_generation_prompt=True

> **译**：add_generation_prompt=True
)

inputs = self.tokenizer(text, return_tensors="pt")

> **译**：inputs = self.tokenizer(text, return_tensors="pt")
response_ids = self.model.generate(**inputs, max_new_tokens=32768)[0][len(inputs.input_ids[0]):].tolist()

> **译**：response_ids = self.model.generate(**inputs, max_new_tokens=32768)[0][len(inputs.input_ids[0]):].tolist()
response = self.tokenizer.decode(response_ids, skip_special_tokens=True)

> **译**：response = self.tokenizer.decode(response_ids, skip_special_tokens=True)

# Update history
self.history.append({"role": "user", "content": user_input})

> **译**：self.history.append({"role": "user", "content": user_input})
self.history.append({"role": "assistant", "content": response})

> **译**：self.history.append({"role": "assistant", "content": response})

return response

> **译**：return response

# Example Usage
if __name__ == "__main__":
chatbot = QwenChatbot()

> **译**：chatbot = QwenChatbot()

# First input (without /think or /no_think tags, thinking mode is enabled by default)
user_input_1 = "How many r's in strawberries?"

> **译**：user_input_1 = "How many r's in strawberries?"
print(f"User: {user_input_1}")

> **译**：print(f"User: {user_input_1}")
response_1 = chatbot.generate_response(user_input_1)

> **译**：response_1 = chatbot.generate_response(user_input_1)
print(f"Bot: {response_1}")

> **译**：print(f"Bot: {response_1}")
print("----------------------")

# Second input with /no_think
user_input_2 = "Then, how many r's in blueberries? /no_think"

> **译**：user_input_2 = "Then, how many r's in blueberries? /no_think"
print(f"User: {user_input_2}")

> **译**：print(f"User: {user_input_2}")
response_2 = chatbot.generate_response(user_input_2)

> **译**：response_2 = chatbot.generate_response(user_input_2)
print(f"Bot: {response_2}")

> **译**：print(f"Bot: {response_2}")
print("----------------------")

# Third input with /think
user_input_3 = "Really? /think"

> **译**：user_input_3 = "Really? /think"
print(f"User: {user_input_3}")

> **译**：print(f"User: {user_input_3}")
response_3 = chatbot.generate_response(user_input_3)

> **译**：response_3 = chatbot.generate_response(user_input_3)
print(f"Bot: {response_3}")

> **译**：print(f"Bot: {response_3}")

### Agentic Usages#

Qwen3 excels in tool calling capabilities. We recommend using Qwen-Agent to make the best use of agentic ability of Qwen3. Qwen-Agent encapsulates tool-calling templates and tool-calling parsers internally, greatly reducing coding complexity.

> **译**：Qwen3 在工具调用能力方面表现出色。我们推荐使用 Qwen-Agent 来充分发挥 Qwen3 的 Agent 能力。Qwen-Agent 内部封装了工具调用模板与解析器，极大地降低了编码复杂度。

To define the available tools, you can use the MCP configuration file, use the integrated tool of Qwen-Agent, or integrate other tools by yourself.

> **译**：要定义可用工具，你可以使用 MCP 配置文件、Qwen-Agent 的集成工具，或者自行集成其他工具。

from qwen_agent.agents import Assistant

> **译**：from qwen_agent.agents import Assistant

# Define LLM
llm_cfg = {
'model': 'Qwen3-30B-A3B',

> **译**：'model': 'Qwen3-30B-A3B',

# Use the endpoint provided by Alibaba Model Studio:
# 'model_type': 'qwen_dashscope',
# 'api_key': os.getenv('DASHSCOPE_API_KEY'),

# Use a custom endpoint compatible with OpenAI API:
'model_server': 'http://localhost:8000/v1', # api_base

> **译**：'model_server': 'http://localhost:8000/v1', # api_base
'api_key': 'EMPTY',

# Other parameters:
# 'generate_cfg': {
# # Add: When the response content is `<think>this is the thought</think>this is the answer;
# # Do not add: When the response has been separated by reasoning_content and content.
# 'thought_in_content': True,
# },
}

# Define Tools
tools = [
{'mcpServers': { # You can specify the MCP configuration file

> **译**：{'mcpServers': { # 你可以指定 MCP 配置文件
'time': {
'command': 'uvx',
'args': ['mcp-server-time', '--local-timezone=Asia/Shanghai']

> **译**：'args': ['mcp-server-time', '--local-timezone=Asia/Shanghai']
},
"fetch": {
"command": "uvx",
"args": ["mcp-server-fetch"]

> **译**："args": ["mcp-server-fetch"]
}
}
},
'code_interpreter', # Built-in tools

> **译**：'code_interpreter', # 内置工具
]

# Define Agent
bot = Assistant(llm=llm_cfg, function_list=tools)

> **译**：bot = Assistant(llm=llm_cfg, function_list=tools)

# Streaming generation
messages = [{'role': 'user', 'content': 'https://qwenlm.github.io/blog/ Introduce the latest developments of Qwen'}]

> **译**：messages = [{'role': 'user', 'content': 'https://qwenlm.github.io/blog/ Introduce the latest developments of Qwen'}]
for responses in bot.run(messages=messages):

> **译**：for responses in bot.run(messages=messages):
pass
print(responses)

> **译**：print(responses)

## Friends of Qwen#

Thanks to the support of so many friends. Qwen is nothing without its friends! We welcome more people or organizations to join our community and help us become better!

> **译**：感谢众多朋友的支持。没有朋友的支持就没有 Qwen 的今天！我们欢迎更多个人与组织加入我们的社区，共同助力我们变得更好！

## Future Work#

Qwen3 represents a significant milestone in our journey toward Artificial General Intelligence (AGI) and Artificial Superintelligence (ASI). By scaling up both pretraining and reinforcement learning (RL), we have achieved higher levels of intelligence. We have seamlessly integrated thinking and non-thinking modes, offering users the flexibility to control the thinking budget. Additionally, we have expanded support for a wide range of languages, enhancing global accessibility.

> **译**：Qwen3 是我们迈向通用人工智能（AGI）与超级人工智能（ASI）征程中的重要里程碑。通过全面扩大预训练与强化学习（RL）的规模，我们达到了更高水平的智能。我们无缝整合了思考与非思考模式，使用户能够灵活控制思考预算。此外，我们还扩展了对广泛语种的支持，进一步增强了全球可访问性。

Looking ahead, we aim to enhance our models across multiple dimensions. This includes refining model architectures and training methodologies to achieve several key objectives: scaling data, increasing model size, extending context length, broadening modalities, and advancing RL with environmental feedback for long-horizon reasoning. We believe we are transitioning from an era focused on training models to one centered on training agents. Our next iteration promises to bring meaningful advancements to everyone’s work and life.

> **译**：展望未来，我们旨在从多个维度提升模型。这包括优化模型架构与训练方法，以实现几个核心目标：扩大数据规模、增加模型参数量、扩展上下文长度、拓宽模态，以及推进结合环境反馈的强化学习以实现长视野推理。我们坚信，我们正从一个专注于训练模型的时代，过渡到一个以训练 Agent（智能体）为核心的时代。我们的下一次迭代势必将为每个人的工作和生活带来实质性的进展。
