/**
 * CodeFrame Default Cpp Template
 * A minimal starter project using C++23 features and CodeFrame utilities.
 * Docs: https://codeframe.run/docs/introduction
 */
#include <codeframe>
#include <print>

#include <webview/webview.h>

#include "core/log-message.h"

int main() {
    fs::path base = getExecutableDir();
    Server gui = Server(base);

    try {
        webview::webview window(true, nullptr);
        window.set_title("Prompt Workbench");
        window.set_size(1280, 720, WEBVIEW_HINT_NONE);

        // Use a proper file:// URL so relative assets load
        std::string url = "http://localhost:2727/";

        window.navigate(url); // or window.set_url(url) if your wrapper uses that name

        window.bind("log", [&](const std::string &args_str) -> std::string {
            cf::json args = cf::json::parse(args_str);
            std::cout << "Ping from UI: " << args[0].get<std::string>() << std::endl;

            cf::json result = {
                {"code", 200}
            };
            return result.dump();
        });

        window.run();
    } catch (const webview::exception &e) {
        std::cerr << e.what() << '\n';
        return 1;
    }

    gui.stop();

    return EXIT_SUCCESS;
}
