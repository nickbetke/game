vx = [[-1, 0],[1,0],[0,1],[0,-1]]

def sigma():
    
    output_div = document.querySelector("#head")
    output_div.innerText = arrr.translate("Alireza")
    print('dadsd')
    return [[1,2,3]]
def reform(a):
    res = [x[:] for x in a]
    l = len(a)
    flag = False
    for i in range(l):
        for j in range(l):
            if a[i][j] == 1:
                for v in vx:
                    ti = i
                    tj = j
                    vi, vj = v
                    ti += vi
                    tj += vj
                    if ti < 0 or tj < 0 or tj >= l or ti >= l:
                        continue
                    if res[ti][tj] == 0:
                        res[ti][tj] = 1
                        flag = True
    if flag:
        for r in res:
            print(r)
    return res, flag