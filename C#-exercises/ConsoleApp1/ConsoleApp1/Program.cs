using System.Drawing;

namespace ConsoleApp1
{
    static class Program
    {
        public static void Main(string[] args)
        {
            int n = 4, m = 4;
            
            int[,] arr = new int[n, m];

            for (int i = 0; i < n; i++)
            {
                int maxNum = 0;
                int sumLine = 0;
                for (int j = 0; j < m; j++) {
                    int num;
                    if (i + j == n - 1)
                    {
                        num = 0;
                    } else {
                        num = InputValidation();
                    }
                    if  (j == 0) maxNum = num; // find max element
                    else if (num > maxNum) maxNum = num;
                    sumLine += num;
                    arr[i, j] = num;
                }
                Console.WriteLine("max_red_"+(i+1)+"="+maxNum);
                Console.WriteLine("suM_red_"+(i+1)+"="+sumLine);
            }

            for (int i = 0; i < m; i++)
            {
                for (int j = 0; j < m; j++)
                {
                    Console.Write(arr[i, j] + " ");
                }
                Console.WriteLine();
            }
        }

        static int InputValidation()
        {
            bool invalidNumber = true;
            int inputNumber = 0;
            while (invalidNumber)
            {
                inputNumber = int.Parse(Console.ReadLine());
                if (inputNumber >= 0 && inputNumber <= 25)
                {
                    invalidNumber = false;
                } else {
                    Console.WriteLine("Please enter a number between 0 and 25");
                }
            }
            return inputNumber;
        }

    }
};