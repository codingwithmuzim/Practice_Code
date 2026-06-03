# 1 Reverse a list without using reverse() or slicing

# def Reverse_list(list):
#     result = []
#     for i in range(len(list) - 1,-1,-1):
#         result.append(list[i])
#     return result

# a=[2,5,54,85,"string"]
# print(Reverse_list(a))

# 2  Find all duplicates in a list
# i)
# def find_all_duplicates(list):
#     result = []
#     for i in list:
#         if list.count(i) > 1 and i not in result:
#             result.append(i)
#     return result
# a=[1,2,3,1,2,3]
# print(find_all_duplicates(a))
# ii)
# def find_all_duplicates(list):
#     data = set()
#     result = []
#     for i in list:
#         if i in data:
#             result.append(i)
#         else:
#             data.add(i)
#     return result
# a=[1,2,3,1,2,3,89,89,76,61,21,2,11,22,2,11]
# print(find_all_duplicates(a))
# 3 Check if two strings are anagrams
# def anagrams(s1,s2):
#     return sorted(s1) == sorted(s2)
# s1='silent'
# s2='listen'
# print(anagrams(s1,s2))  # True
# a1='hello'
# a2='dear'
# print(anagrams(a1,a2))  # True
# 4 Find the most frequent element in a list
def  most_frequent_element(a):
    max_count=0
    result = []
    for i in a:
        count = a.count(i)
        if count > max_count:
            max_count = count
            result = i
    return max_count,result
    
a=[1,2,3,1,2,3,89,89,2,2,2,2,2,2,2,2,2,76,61,21,2,11,22,2,11,1,1,1,1,1]

print(most_frequent_element(a))





