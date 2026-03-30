#!/usr/bin/env python3
"""
API 测试脚本
测试通义万相和火山方舟豆包的图片生成 API
"""

import requests
import json
import time
import sys

# API Keys
DASHSCOPE_KEY = "sk-b5f5229cae484e288cf9f70f70b621e6"
VOLCENGINE_KEY = "6fa0fdda-804a-4db1-88d3-561babd40536"

def test_dashscope_text2img():
    """测试通义万相文生图"""
    print("\n=== 测试通义万相文生图 ===")
    
    url = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis"
    headers = {
        "Authorization": f"Bearer {DASHSCOPE_KEY}",
        "Content-Type": "application/json",
        "X-DashScope-Async": "enable"
    }
    data = {
        "model": "wanx-v1",
        "input": {
            "prompt": "一个年轻女孩，黑色长卷发，甜美风格，高清人像摄影"
        },
        "parameters": {
            "style": "<auto>",
            "size": "1024*1024",
            "n": 1
        }
    }
    
    start = time.time()
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        elapsed = time.time() - start
        
        print(f"状态码: {response.status_code}")
        print(f"响应时间: {elapsed:.2f}s")
        
        result = response.json()
        print(f"响应: {json.dumps(result, ensure_ascii=False, indent=2)}")
        
        if response.status_code == 200:
            print("✅ 通义万相 API 连接成功!")
            return True
        else:
            print("❌ 通义万相 API 连接失败")
            return False
    except Exception as e:
        print(f"❌ 请求失败: {e}")
        return False

def test_dashscope_models():
    """测试通义万相可用模型列表"""
    print("\n=== 测试通义万相模型列表 ===")
    
    # 尝试获取模型列表
    url = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis"
    headers = {
        "Authorization": f"Bearer {DASHSCOPE_KEY}",
        "Content-Type": "application/json"
    }
    
    # 测试不同的模型
    models = ["wanx-v1", "wanx-v2", "wanx-style-repaint-v1", "wanx-sketch-to-image-v1"]
    
    for model in models:
        print(f"\n测试模型: {model}")
        data = {
            "model": model,
            "input": {
                "prompt": "test"
            }
        }
        try:
            response = requests.post(url, headers=headers, json=data, timeout=10)
            print(f"  状态: {response.status_code}")
        except Exception as e:
            print(f"  错误: {e}")

def test_volcengine_text2img():
    """测试火山方舟豆包文生图"""
    print("\n=== 测试火山方舟豆包文生图 ===")
    
    url = "https://ark.cn-beijing.volces.com/api/v3/images/generations"
    headers = {
        "Authorization": f"Bearer {VOLCENGINE_KEY}",
        "Content-Type": "application/json"
    }
    data = {
        "model": "seedream-3.0",
        "prompt": "一个年轻女孩，黑色长卷发，甜美风格，高清人像摄影",
        "size": "1024x1024",
        "n": 1
    }
    
    start = time.time()
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        elapsed = time.time() - start
        
        print(f"状态码: {response.status_code}")
        print(f"响应时间: {elapsed:.2f}s")
        
        result = response.json()
        print(f"响应: {json.dumps(result, ensure_ascii=False, indent=2)}")
        
        if response.status_code == 200:
            print("✅ 火山方舟豆包 API 连接成功!")
            return True
        else:
            print("❌ 火山方舟豆包 API 连接失败")
            return False
    except Exception as e:
        print(f"❌ 请求失败: {e}")
        return False

def test_volcengine_chat():
    """测试火山方舟豆包对话模型"""
    print("\n=== 测试火山方舟豆包对话模型 ===")
    
    url = "https://ark.cn-beijing.volces.com/api/v3/chat/completions"
    headers = {
        "Authorization": f"Bearer {VOLCENGINE_KEY}",
        "Content-Type": "application/json"
    }
    data = {
        "model": "doubao-pro-4k",
        "messages": [
            {"role": "user", "content": "你好"}
        ]
    }
    
    start = time.time()
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        elapsed = time.time() - start
        
        print(f"状态码: {response.status_code}")
        print(f"响应时间: {elapsed:.2f}s")
        
        result = response.json()
        print(f"响应: {json.dumps(result, ensure_ascii=False, indent=2)}")
        
        if response.status_code == 200:
            print("✅ 火山方舟豆包对话 API 连接成功!")
            return True
        else:
            print("❌ 火山方舟豆包对话 API 连接失败")
            return False
    except Exception as e:
        print(f"❌ 请求失败: {e}")
        return False

def main():
    print("=" * 60)
    print("变美助手 - API 连接测试")
    print("=" * 60)
    
    # 测试通义万相
    dashscope_ok = test_dashscope_text2img()
    
    # 测试火山方舟豆包
    volcengine_img_ok = test_volcengine_text2img()
    volcengine_chat_ok = test_volcengine_chat()
    
    print("\n" + "=" * 60)
    print("测试结果汇总")
    print("=" * 60)
    print(f"通义万相文生图: {'✅' if dashscope_ok else '❌'}")
    print(f"火山方舟图片生成: {'✅' if volcengine_img_ok else '❌'}")
    print(f"火山方舟对话: {'✅' if volcengine_chat_ok else '❌'}")

if __name__ == "__main__":
    main()
