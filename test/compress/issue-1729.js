switch_caseblock_function: {
    input: {
        switch (0) {
          case 0:
            console.log(g());
            break;
          case 1:
            function g() { return "fn"; }
        }
    }
    expect_stdout: "fn"
}
