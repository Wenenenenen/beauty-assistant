#!/usr/bin/env python3
"""
查询通义万相异步任务结果
"""

import requests
import json
import time

DASHSCOPE_KEY = "sk-b5f5229cae484e288cf9f70f70b621e6"

def query_task(task_id):
    """查询异步任务结果"""
    url = f"https://dashscope.aliyuncs.com/api/v1/tasks/{task_id}"
    headers = {
        "Authorization": f"Bearer {DASHSCOPE_KEY}"
    }
    
    response = requests.get(url, headers=headers)
    return response.json()

def wait_for_task(task_id, max_wait=60):
    """等待任务完成"""
    print(f"等待任务完成: {task_id}")
    print(f"最大等待时间: {max_wait}秒")
    
    start = time.time()
    while time.time() - start < max_wait:
        result = query_task(task_id)
        status = result.get("output", {}).get("task_status")
        print(f"  状态: {status}")
        
        if status == "SUCCEEDED":
            print("\n✅ 任务完成!")
            return result
        elif status == "FAILED":
            print("\n❌ 任务失败!")
            return result
        
        time.sleep(3)
    
    print("\n⏰ 超时")
    return None

def main():
    # 上一次测试的任务 ID
    task_id = "735768d8-60b8-4593-9488-c18250595be7"
    
    print("=" * 60)
    print("查询通义万相任务结果")
    print("=" * 60)
    
    result = wait_for_task(task_id)
    
    if result:
        print("\n完整响应:")
        print(json.dumps(result, ensure_ascii=False, indent=2))
        
        # 提取图片 URL
        if result.get("output", {}).get("task_status") == "SUCCEEDED":
            results = result.get("output", {}).get("results", [])
            if results:
                print("\n" + "=" * 60)
                print("生成的图片:")
                for i, r in enumerate(results, 1):
                    print(f"  {i}. {r.get('url')}")

if __name__ == "__main__":
    main()
