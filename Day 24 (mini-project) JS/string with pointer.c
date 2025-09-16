
#include<stdio.h>
#include<conio.h>

#define MAXSIZE 5

int stack[MAXSIZE];
int top=0;

void main()
{
    void push();
    void pop();
    void display();

    int ch=1, i;
    clrscr();

    while(1)
    {
        printf("\n\n **************main menu");
        printf("\n1.push\n2.pop\n3.exit\n enter your choice");

        scanf("%d",&ch);

        switch(ch)
        {
            case 1:push(); display();break;
            case 2:pop(); display();break;
            case 3:exit(0);break;
            default:printf("\n invalid choice");
        }
    }
}

void push()
{
    int num;
    if(top>=MAXSIZE)
    {
        printf("\n stack is full");
    }
    else
    {
        if(top<0)
            top=0;
        printf("\n enter the stack element");
        scanf("%d",&num);
        stack[top++]=num;
    }
}

void pop()
{
    if(top>=0)
        top--;
}

void display()
{
    int i;
    if(top<=0)
        printf("\n stack empty");
    else
    {
        for(i=top-1;i>=0;i--)
        {
            printf("\n %d",stack[i]);
            if(i==(top-1))
                printf("---->top");
        }
    }
}

// Output of Program for Stack using array
/*
**************main menu**************
1.push
2.pop
3.exit

enter your choice1
enter the stack element10
10---->top
*/