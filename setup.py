"""python3 setup.py  ثم  python3 -m http.server 8000  ثم افتح http://localhost:8000"""
import base64, json, os
A = {}
for n in (1, 2, 3):
    A.update(json.load(open(f"assets{n}.json")))
def data(v):
    return data(A[v[1:]]) if v.startswith("@") else base64.b64decode(v)
for path, v in A.items():
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "wb").write(data(v))
print(len(A), "ملفًا")
