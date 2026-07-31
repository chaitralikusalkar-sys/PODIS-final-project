import os

def delete_file(path):

    if os.path.exists(path):

        os.remove(path)


def folder_size(folder):

    total = 0

    for root, dirs, files in os.walk(folder):

        for file in files:

            path = os.path.join(root, file)

            total += os.path.getsize(path)

    return total