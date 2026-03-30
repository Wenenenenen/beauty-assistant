# API 注册与测试指南

> 更新时间：2026-03-26

---

## 一、通义万相（阿里云）

### 1.1 注册流程

**步骤 1：注册阿里云账号**
- 访问：https://www.aliyun.com/
- 点击右上角「免费注册」
- 按提示完成手机验证

**步骤 2：开通 DashScope 服务**
- 访问：https://dashscope.console.aliyun.com/
- 点击「开通服务」
- 选择「按量付费」（有免费额度）

**步骤 3：获取 API Key**
- 进入：https://dashscope.console.aliyun.com/apiKey
- 点击「创建 API Key」
- 复制保存 API Key（只显示一次）

### 1.2 免费额度

| 模型 | 免费额度 | 说明 |
|------|----------|------|
| wanx-v1 | 100张/月 | 文生图基础版 |
| wanx-v2 | 100张/月 | 文生图增强版 |
| 其他模型 | 按量付费 | 无免费额度 |

### 1.3 API 调用示例

**文生图**：
```bash
curl -X POST 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -H 'X-DashScope-Async: enable' \
  -d '{
    "model": "wanx-v1",
    "input": {
      "prompt": "一个穿着白色连衣裙的女孩，站在花海中，阳光明媚"
    },
    "parameters": {
      "style": "<auto>",
      "size": "1024*1024",
      "n": 1
    }
  }'
```

**图像编辑（换发型）**：
```bash
curl -X POST 'https://dashscope.aliyuncs.com/api/v1/services/aigc/image-generation/generation' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -H 'X-DashScope-Async: enable' \
  -d '{
    "model": "wanx-style-repaint-v1",
    "input": {
      "image_url": "https://your-image-url.jpg",
      "prompt": "换成黑色长卷发发型"
    }
  }'
```

### 1.4 Python SDK 示例

```python
import dashscope
from dashscope import ImageSynthesis

# 设置 API Key
dashscope.api_key = "YOUR_API_KEY"

# 文生图
response = ImageSynthesis.call(
    model="wanx-v1",
    prompt="一个女孩，黑色长卷发，甜美风格",
    size="1024*1024",
    n=1
)

if response.status_code == 200:
    print(response.output.results[0].url)
else:
    print(response.message)
```

### 1.5 相关文档

- [万相文生图API文档](https://help.aliyun.com/zh/model-studio/text-to-image-v2-api-reference)
- [图像编辑API文档](https://help.aliyun.com/zh/model-studio/wanx-image-edit-api-reference)
- [Python SDK文档](https://help.aliyun.com/zh/dashscope/developer-reference/python-sdk)

---

## 二、即梦AI（字节跳动/火山引擎）

### 2.1 注册流程

**方式一：通过火山引擎（推荐，有API）**

**步骤 1：注册火山引擎账号**
- 访问：https://www.volcengine.com/
- 点击「免费注册」

**步骤 2：开通豆包大模型服务**
- 访问：https://console.volcengine.com/ark
- 点击「开通服务」

**步骤 3：获取 API Key**
- 进入：https://console.volcengine.com/ark/api-key
- 创建 API Key
- 复制保存

**方式二：通过即梦官网（免费体验，无API）**

- 访问：https://jimeng.jianying.com/
- 使用抖音/火山账号登录
- 每日免费额度

### 2.2 免费额度

| 渠道 | 免费额度 | 说明 |
|------|----------|------|
| 火山引擎 | 新用户充值1元激活，送20万张 | 即梦3.0 |
| 即梦官网 | 每日免费额度 | 体验版 |

### 2.3 API 调用示例

**文生图**：
```bash
curl -X POST 'https://ark.cn-beijing.volces.com/api/v3/images/generations' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "seedream-4.0",
    "prompt": "一个女孩，黑色长卷发，甜美风格，高清人像",
    "size": "1024x1024",
    "n": 1
  }'
```

**图生图（换发型）**：
```bash
curl -X POST 'https://ark.cn-beijing.volces.com/api/v3/images/edits' \
  -H 'Authorization: Bearer YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "seedream-4.0",
    "image": "base64_encoded_image",
    "prompt": "换成黑色长卷发发型",
    "size": "1024x1024"
  }'
```

### 2.4 Python SDK 示例

```python
import requests

API_KEY = "YOUR_API_KEY"
url = "https://ark.cn-beijing.volces.com/api/v3/images/generations"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

data = {
    "model": "seedream-4.0",
    "prompt": "一个女孩，黑色长卷发，甜美风格",
    "size": "1024x1024",
    "n": 1
}

response = requests.post(url, headers=headers, json=data)
print(response.json())
```

### 2.5 相关文档

- [即梦AI API文档](https://www.explinks.com/blog/ua-guide-to-applying-and-using-dream-ai-api/)
- [火山引擎控制台](https://console.volcengine.com/ark)
- [即梦官网](https://jimeng.jianying.com/)

---

## 三、对比测试方案

### 3.1 测试用例设计

准备一张测试照片：
- 正面照，五官清晰
- 光线充足
- 背景简洁

**测试场景**：

| 场景 | Prompt | 目的 |
|------|--------|------|
| 发型生成 | "换成黑色长卷发" | 测试发型生成效果 |
| 发型生成 | "换成短发波波头" | 测试短发效果 |
| 美妆效果 | "添加红色口红，自然妆容" | 测试美妆效果 |
| 穿搭生成 | "穿上白色连衣裙" | 测试穿搭生成 |

### 3.2 评分标准

| 维度 | 评分 (1-5) | 说明 |
|------|------------|------|
| 真实感 | | 生成效果是否自然 |
| 发型匹配度 | | 是否符合prompt要求 |
| 人脸保持度 | | 五官是否保持一致 |
| 生成速度 | | 响应时间 |
| 单次成本 | | 性价比 |

### 3.3 测试脚本

```python
import requests
import time
import base64
import json

class ImageAPITester:
    def __init__(self):
        self.results = []
    
    def test_tongyi(self, api_key, image_path, prompt):
        """测试通义万相"""
        start_time = time.time()
        
        # 读取图片并转base64
        with open(image_path, 'rb') as f:
            image_base64 = base64.b64encode(f.read()).decode()
        
        # 调用API
        url = "https://dashscope.aliyuncs.com/api/v1/services/aigc/image-generation/generation"
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "X-DashScope-Async": "enable"
        }
        data = {
            "model": "wanx-style-repaint-v1",
            "input": {
                "image": image_base64,
                "prompt": prompt
            }
        }
        
        response = requests.post(url, headers=headers, json=data)
        elapsed = time.time() - start_time
        
        return {
            "api": "通义万相",
            "prompt": prompt,
            "response": response.json(),
            "elapsed": elapsed,
            "status": response.status_code
        }
    
    def test_jimeng(self, api_key, image_path, prompt):
        """测试即梦AI"""
        start_time = time.time()
        
        with open(image_path, 'rb') as f:
            image_base64 = base64.b64encode(f.read()).decode()
        
        url = "https://ark.cn-beijing.volces.com/api/v3/images/edits"
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
        data = {
            "model": "seedream-4.0",
            "image": image_base64,
            "prompt": prompt,
            "size": "1024x1024"
        }
        
        response = requests.post(url, headers=headers, json=data)
        elapsed = time.time() - start_time
        
        return {
            "api": "即梦AI",
            "prompt": prompt,
            "response": response.json(),
            "elapsed": elapsed,
            "status": response.status_code
        }
    
    def save_results(self, filename="api_test_results.json"):
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(self.results, f, ensure_ascii=False, indent=2)

# 使用示例
if __name__ == "__main__":
    tester = ImageAPITester()
    
    # 测试通义万相
    tongyi_key = "YOUR_TONGYI_API_KEY"
    jimeng_key = "YOUR_JIMENG_API_KEY"
    test_image = "test_photo.jpg"
    
    prompts = [
        "换成黑色长卷发",
        "换成短发波波头",
        "添加红色口红"
    ]
    
    for prompt in prompts:
        print(f"\n测试: {prompt}")
        
        # 测试通义万相
        result1 = tester.test_tongyi(tongyi_key, test_image, prompt)
        print(f"通义万相: {result1['elapsed']:.2f}s")
        
        # 测试即梦AI
        result2 = tester.test_jimeng(jimeng_key, test_image, prompt)
        print(f"即梦AI: {result2['elapsed']:.2f}s")
        
        tester.results.extend([result1, result2])
    
    tester.save_results()
```

---

## 四、快速开始清单

### 4.1 通义万相

- [ ] 注册阿里云账号
- [ ] 开通 DashScope 服务
- [ ] 获取 API Key
- [ ] 测试文生图功能
- [ ] 测试图像编辑功能

**访问链接**：
- 控制台：https://dashscope.console.aliyun.com/
- API Key：https://dashscope.console.aliyun.com/apiKey
- 文档：https://help.aliyun.com/zh/model-studio/

### 4.2 即梦AI

- [ ] 注册火山引擎账号
- [ ] 开通豆包大模型服务
- [ ] 充值1元激活（送20万张）
- [ ] 获取 API Key
- [ ] 测试文生图功能
- [ ] 测试图生图功能

**访问链接**：
- 控制台：https://console.volcengine.com/ark
- API Key：https://console.volcengine.com/ark/api-key
- 即梦官网：https://jimeng.jianying.com/

---

## 五、注意事项

1. **API Key 保密**：不要泄露给他人，不要提交到公开仓库
2. **免费额度**：先用免费额度测试，确认效果后再付费
3. **异步调用**：图片生成通常需要几秒到几十秒，需要异步等待结果
4. **图片存储**：生成的图片URL通常有时效限制，需要及时保存

---

## 六、下一步

1. 完成两个平台的注册
2. 获取 API Key
3. 准备测试照片
4. 运行测试脚本
5. 对比效果，选择最佳方案

---

> 更新时间：2026-03-26
