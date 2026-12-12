namespace ProgrammingBasic;

public class Exam
{
    public static void Main(string[] args)
    {
        Console.WriteLine("Pick a number to get a result for exercise:");
        
        if (!int.TryParse(Console.ReadLine(), out int exercise))
        {
            Console.WriteLine("Please enter a valid number.");
            return;
        }
        
        switch (exercise)
        {
            case 1:
                PrintResult(exercise, Exercise1());
                break;
            case 2:
                PrintResult(exercise, Exercise2());
                break;
            case 3:
                PrintResult(exercise, Exercise3());
                break;
            case 4:
                PrintResult(exercise, Exercise4());
                break;
            case 5:
                PrintResult(exercise, Exercise5());
                break;
            case 6:
                PrintResult(exercise, Exercise6());
                break;
            case 7:
                PrintResult(exercise, Exercise7());
                break;
            case 8:
                PrintResult(exercise, Exercise8());
                break;
            default:
                Console.WriteLine("Invalid exercise number. Valid numbers are between 1 and 8");
                break;
        }
    }

    private static void PrintResult(int exercise, long result)
    {
        Console.WriteLine($"This is the result from Exercise {exercise}: {result}");
    }

    static int Exercise1()
    {
        int sum = 0;

        for (int i = 1; i < 1000; i++)
        {
            if (i % 3 == 0 || i % 5 == 0) sum += i;
        }

        return sum;
    }

    static int Exercise2()
    {
        int a = 1;
        int b = 2;
        int sum = 0;

        while (b <= 4000000)
        {
            if (b % 2 == 0) sum += b;

            int nextFibonacci = a + b;

            a = b;
            b = nextFibonacci;
        }

        return sum;
    }

    static long Exercise3()
    {
        long number = 600851475143;
        long largestFactor = 0;
        long factor = 2;

        while (factor * factor <= number)
        {
            if (number % factor == 0)
            {
                largestFactor = factor;
                number /= factor;
            }
            else factor++;
        }

        return number > largestFactor ? number : largestFactor;
    }

    static int Exercise4()
    {
        int largestPalindrome = 0;

        for (int a = 999; a >= 100; a--)
        {
            for (int b = 999; b >= 100; b--)
            {
                int product = a * b;
                string number = product.ToString();
                string reversedString = new string(number.Reverse().ToArray());

                if (number == reversedString && product > largestPalindrome)
                {
                    largestPalindrome = product;
                    break;
                }
            }
        }

        return largestPalindrome;
    }

    static int Exercise5()
    {
        int number = 20;

        while (!IsDivisibleByAll(number))
        {
            number += 20;
        }

        return number;
    }

    static bool IsDivisibleByAll(int number)
    {
        for (int divisor = 1; divisor <= 20; divisor++)
        {
            if (number % divisor != 0) return false;
        }

        return true;
    }
    
    static int Exercise6()
    {
        int n = 100;

        int sum = n * (n + 1) / 2;
        int squareOfSum = sum * sum;
        
        int sumOfSquares = n * (n + 1) * (2* n + 1) / 6;
        
        return squareOfSum - sumOfSquares;
    }

    static int Exercise7()
    {
        int primeCount = 1;
        int number = 3;

        while (primeCount <= 10001)
        {
            if (IsPrime(number)) primeCount++;

            number += 2;
        }

        return number - 2;
    }

    static bool IsPrime(int number)
    {
        for (int divisor = 3; divisor * divisor <= number; divisor += 2)
        {
            if (number % divisor == 0) return false;
        }

        return true;
    }

    static int Exercise8()
    {
        for (int a = 1; a < 1000; a++)
        {
            for (int b = a + 1; b < 1000; b++)
            {
                int c = 1000 - a - b;

                if (a * a + b * b == c * c)
                {
                    return a * b * c;
                }
            }
        }

        return 0;
    }
}