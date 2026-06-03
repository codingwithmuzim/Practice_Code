# =============================================================
# ===============================================String Methods
# =============================================================
# Case Conversion
# s.upper()          # Convert to uppercase         "ali".upper() -> "ALI"
# s.lower()          # Convert to lowercase         "ALI".lower() -> "ali"
# s.title()          # First letter of each word    "hello world".title() -> "Hello World"
# s.capitalize()     # First letter capital         "hello".capitalize() -> "Hello"
# s.swapcase()       # Reverse case                 "HeLLo".swapcase() -> "hEllO"
# # Remove Spaces
# s.strip()          # Remove both side spaces      "  ali  ".strip() -> "ali"
# s.lstrip()         # Remove left spaces           "  ali".lstrip() -> "ali"
# s.rstrip()         # Remove right spaces          "ali  ".rstrip() -> "ali"
# # Search
# s.find()           # Return index or -1           "hello".find("e") -> 1
# s.index()          # Return index or error        "hello".index("e") -> 1
# s.count()          # Count occurrences            "hello".count("l") -> 2
# # Replace
# s.replace()        # Replace substring            "hello".replace("l","x") -> "hexxo"
# # Split / Join
# s.split()          # String to list               "a,b,c".split(",") -> ['a','b','c']
# s.join()           # List to string               ",".join(['a','b','c']) -> "a,b,c"
# # Check Start / End
# s.startswith()     # Check prefix                 "hello".startswith("he") -> True
# s.endswith()       # Check suffix                 "hello".endswith("lo") -> True
# # Validation Methods
# s.isalpha()        # Only letters                 "abc".isalpha() -> True
# s.isdigit()        # Only digits                  "123".isdigit() -> True
# s.isalnum()        # Letters + digits             "abc123".isalnum() -> True
# s.islower()        # All lowercase                "abc".islower() -> True
# s.isupper()        # All uppercase                "ABC".isupper() -> True
# s.isspace()        # Only spaces                  "   ".isspace() -> True
# # Alignment
# s.center()         # Center align                 "Ali".center(10,'*') -> "***Ali****"
# s.ljust()          # Left align                   "Ali".ljust(10,'-') -> "Ali-------"
# s.rjust()          # Right align                  "Ali".rjust(10,'-') -> "-------Ali"
# # Zero Padding
# s.zfill()          # Fill zeros left              "25".zfill(5) -> "00025"
# # Partitioning
# s.partition()      # Split into 3 parts           "a-b-c".partition("-") -> ('a','-','b-c')
# s.rpartition()     # Split from right             "a-b-c".rpartition("-") -> ('a-b','-','c')
# # Miscellaneous
# s.splitlines()     # Split by newline             "a\nb".splitlines() -> ['a','b']
# s.casefold()       # Strong lower()               "HELLO".casefold() -> "hello"
# s.removeprefix()   # Remove prefix                "Mr Ali".removeprefix("Mr ") -> "Ali"
# s.removesuffix()   # Remove suffix                "Ali.txt".removesuffix(".txt") -> "Ali"
# =============================================================
# ===============================================List Methods
# =============================================================
# lst.append()        # Add single item at end          [1,2].append(3) -> [1,2,3]
# lst.extend()        # Add multiple items             [1,2].extend([3,4]) -> [1,2,3,4]
# lst.insert()        # Insert at index                [1,2,3].insert(1,100) -> [1,100,2,3]
# lst.remove()        # Remove first matching value    [1,2,3,2].remove(2) -> [1,3,2]
# lst.pop()           # Remove last item              [1,2,3].pop() -> 3
# lst.pop(index)      # Remove item by index          [1,2,3].pop(1) -> 2
# lst.clear()         # Remove all items              [1,2,3].clear() -> []
# lst.index()         # Find first index              [10,20,30].index(20) -> 1
# lst.count()         # Count occurrences             [1,2,2,3].count(2) -> 2
# lst.sort()          # Sort ascending                [3,1,2].sort() -> [1,2,3]
# lst.sort(reverse=True) # Sort descending           [3,1,2].sort(reverse=True) -> [3,2,1]
# lst.reverse()       # Reverse list                  [1,2,3].reverse() -> [3,2,1]
# lst.copy()          # Create shallow copy           [1,2,3].copy() -> [1,2,3]
# =============================================================
# ===============================================Set Methods
# =============================================================
# s.add()                  # Add item                           {1,2}.add(3) -> {1,2,3}
# s.update()               # Add multiple items                 {1,2}.update([3,4]) -> {1,2,3,4}
# s.remove()               # Remove item                        {1,2,3}.remove(2) -> {1,3}
# s.discard()              # Remove if exists                   {1,2,3}.discard(2) -> {1,3}
# s.pop()                  # Remove random item                 {1,2,3}.pop() -> 1 (or 2 or 3)
# s.clear()                # Remove all items                   {1,2}.clear() -> set()
# s.union()                # Combine sets                       {1,2}.union({3,4}) -> {1,2,3,4}
# s.intersection()         # Common values                      {1,2,3}.intersection({2,3,4}) -> {2,3}
# s.difference()           # Values in first only               {1,2,3}.difference({2}) -> {1,3}
# s.symmetric_difference() # Non-common values                  {1,2,3}.symmetric_difference({2,4}) -> {1,3,4}
# s.issubset()             # Check subset                       {1,2}.issubset({1,2,3}) -> True
# s.issuperset()           # Check superset                     {1,2,3}.issuperset({1,2}) -> True
# s.isdisjoint()           # No common elements                 {1,2}.isdisjoint({3,4}) -> True
# s.copy()                 # Create shallow copy                {1,2}.copy() -> {1,2}
# s.intersection_update()  # Keep only common values            {1,2,3}.intersection_update({2,3,4}) -> {2,3}
# s.difference_update()    # Remove common values               {1,2,3}.difference_update({2}) -> {1,3}
# s.symmetric_difference_update() # Update with non-common      {1,2,3}.symmetric_difference_update({2,4}) -> {1,3,4}
# s.update()               # Merge sets                         {1,2}.update({3,4}) -> {1,2,3,4}
# =============================================================
# ===============================================tuple Methods
# =============================================================
# tup.count()         # Count occurrences             (1,2,2,3).count(2) -> 2
# tup.index()         # Find first index             (10,20,30).index(20) -> 1
# len(t)             # Count elements                  len((1,2,3)) -> 3
# min(t)             # Smallest value                  min((3,1,2)) -> 1
# max(t)             # Largest value                   max((3,1,2)) -> 3
# sum(t)             # Sum of values                   sum((1,2,3)) -> 6
# sorted(t)          # Return sorted list              sorted((3,1,2)) -> [1,2,3]
# tuple()            # Convert to tuple                tuple([1,2,3]) -> (1,2,3)
# t[index]           # Access item                     (10,20,30)[1] -> 20
# t[-1]              # Last item                       (10,20,30)[-1] -> 30
# t[start:end]       # Slicing                         (1,2,3,4)[1:3] -> (2,3)
# t[::-1]            # Reverse tuple                   (1,2,3)[::-1] -> (3,2,1)
# x in t             # Check existence                 2 in (1,2,3) -> True
# x not in t         # Check absence                   5 not in (1,2,3) -> True
# =============================================================
# ===============================================Dict Methods
# =============================================================
# d.clear()           # Remove all items                  {'a':1,'b':2}.clear() -> {}
# d.copy()            # Create shallow copy              {'a':1}.copy() -> {'a':1}
# d.get()             # Get value by key                 {'a':1}.get('a') -> 1
# d.get()             # Return default if key missing    {'a':1}.get('b',0) -> 0
# d.items()           # Return key-value pairs           {'a':1,'b':2}.items() -> dict_items([('a',1),('b',2)])
# d.keys()            # Return all keys                  {'a':1,'b':2}.keys() -> dict_keys(['a','b'])
# d.values()          # Return all values                {'a':1,'b':2}.values() -> dict_values([1,2])
# d.pop()             # Remove key and return value      {'a':1,'b':2}.pop('a') -> 1
# d.pop()             # Return default if key missing    {'a':1}.pop('b',0) -> 0
# d.popitem()         # Remove last inserted item        {'a':1,'b':2}.popitem() -> ('b',2)
# d.setdefault()      # Get value or set default         {'a':1}.setdefault('b',0) -> 0
# d.update()          # Update dictionary                {'a':1}.update({'b':2}) -> {'a':1,'b':2}
# dict.fromkeys()     # Create dict from keys            dict.fromkeys(['a','b'],0) -> {'a':0,'b':0}
# d[key]              # Access value                     {'a':1}['a'] -> 1
# d[key] = value      # Add/Update key                   d['a'] = 100
# del d[key]          # Delete key                       del d['a']
# key in d            # Check key exists                 'a' in {'a':1} -> True
# key not in d        # Check key not exists             'b' not in {'a':1} -> True
# len(d)              # Count key-value pairs            len({'a':1,'b':2}) -> 2
# d.items()           # Iterate key-value pairs          for k,v in d.items()
# d.keys()            # Iterate keys                     for k in d.keys()
# d.values()          # Iterate values                   for v in d.values()

print(dir(tuple))