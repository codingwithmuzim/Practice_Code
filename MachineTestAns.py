# 1. Write a program to reverse a string without using slicing.

# def reverse_string(text):
#     templist = text.split(" ")
#     res = []
#     for i in range(len(templist) - 1,-1,-1):
#         res.append(templist[i])
#     return " ".join(res)
# print(reverse_string("i love python"))
# # output -- python love i

# # for complete reverse
# def complete_reverse_string(text):
#     res = ''
#     for i in range(len(text) - 1 ,-1,-1):
#         res += text[i]

#     return res

# print(complete_reverse_string("i love python"))
# # output -- nohtyp evol i

# 2. Check whether a number is **prime or not**.

# def Check_prime_or_not(num):
#     if num <= 1:
#         return "Not a Prime Number"
#     count = 0
#     for i in range(1,num+1):
#         if num % i == 0:
#             count += 1
#     if count == 2:
#         return "Prime Number"
#     else:
#         return "Not a Prime Number"

# print(Check_prime_or_not(10))

# def is_prime(num):
#     if num <= 1:
#         return False
#     for i in range(2,int(num ** 0.5)+1):
#         if num % i == 0:
#             return False
    
#     return True
# print(is_prime(53))

# 3. Find factorial of a number using recursion.
# def facto(num):
#     if num == 1:
#         return 1
#     if num == 2:
#         return 2
#     res = 1
#     for i in range(num,0,-1):
#         res *= i
#     return res
# print(facto(2))

# 4. Swap two variables without using a third variable.
# def swap(a,b):
#     a,b = b,a
#     return a,b
# a,b = swap(1,20)

# print(a,b)

# 5. Count vowels in a string.
# def vowels_count(text):
#     count = 0
#     vowels = 'AEIOUaeiou'
#     for i in text:
#         if i in vowels:
#             count +=1
        
#     return count
# print(vowels_count("Khhsgdfjkl"))

# 6. Find the largest number in a list without using `max()`.
# def find_largest(lis):
#     maxres = lis[0]
#     for i in lis:
#         if maxres <= i:
#             maxres = i

#     return maxres

# print(find_largest([1,2,3,14,5,90]))
# # 2nd hiegest
# def find_largest(lis):
#     maxres = lis[0]
#     max2nd = lis[0]
#     for i in lis:
#         if maxres <= i:
#             maxres = i
    
#     for i in lis:
#         if i == maxres:
#             continue
#         elif max2nd <= i:
#             max2nd = i

#     return maxres,max2nd

# print(find_largest([1,2,3,14,5,90]))

# 7. Remove duplicates from a list.
# using set
# def remove_dup(lis):
#     res = set(lis)
#     return list(res)
# print(remove_dup([1,1,1,2,2,3,3]))

# def remove_dup(lis):
#     res = []
#     for i in lis:
#         if i not in res:
#             res.append(i)
#     return res
# print(remove_dup([1,3,3]))

# 8. Check palindrome string.
# def is_palindrome(text):
#     text = text.lower()
#     res = text[::-1]
#     return   "Is palindrome" if text == res else "Is Not palindrome"
# print(is_palindrome("ala"))

#  2. Logic Building (Important)
# 1. Find second largest number in a list.
# def find_largest(lis):
#     lis = list(set(lis))
#     if len(lis) <= 1:
#         return "list Length is 1" 
#     maxres = lis[0]
#     max2nd = lis[0]
#     for i in lis:
#         if maxres <= i:
#             maxres = i
#     for i in lis:
#         if i == maxres:
#             continue
#         elif max2nd <= i:
#             max2nd = i
#     return maxres,max2nd
# print(find_largest([-2,-2,-2,-1,-9]))

# 2. Count frequency of each character in a string.
# def Count_frequency_string(text):
#     res = ''
#     for i in set(text):
#         res += i + str(text.count(i))

#     return res
# print(Count_frequency_string("ali"))

def Count_frequency_string(text):
    res = {}
    for i in set(text):
        res[i]  = text.count(i)
    return res
print(Count_frequency_string("ali"))


s.upper()       # UPPERCASE
s.lower()       # lowercase
s.title()       # Title Case
s.capitalize() # First letter capital
s.swapcase()    # Case reverse

s.strip()       # Remove spaces both sides
s.lstrip()      # Remove left spaces
s.rstrip()      # Remove right spaces

s.replace()     # Replace text
s.split()       # Convert string to list 
s.join()        # Join list into string ",".join(text)

s.find()        # Find index return -1 if not found
s.index()       # Find index (error if not found)
s.count()       # Count occurrences

s.startswith() # Check prefix
s.endswith()   # Check suffix

s.isalpha()    # Only letters
s.isdigit()    # Only digits
s.isalnum()    # Letters + digits
s.isspace()    # Only spaces

s.center()
s.ljust()
s.rjust()

s.zfill()