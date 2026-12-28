import { MakerSquirrel } from '@electron-forge/maker-squirrel';
import { MakerZIP } from '@electron-forge/maker-zip';
import { MakerDeb } from '@electron-forge/maker-deb';
import { MakerRpm } from '@electron-forge/maker-rpm';
import { AutoUnpackNativesPlugin } from '@electron-forge/plugin-auto-unpack-natives';
import { WebpackPlugin } from '@electron-forge/plugin-webpack';
import { FusesPlugin } from '@electron-forge/plugin-fuses';
import { FuseV1Options, FuseVersion } from '@electron/fuses';
import { PublisherGitHub } from '@electron-forge/publisher-github';

const config = {
  packagerConfig: {
    asar: true,
    ignore: (file) => {
      if (!file) return false;

      const normalizedFile = file.replace(/\\/g, '/');
      const isWebpackOutput = /^\/?\.webpack(?:\/|$)/.test(normalizedFile);
      const isNodeModulesRoot = /^\/?node_modules\/?$/.test(normalizedFile);
      const isSqliteRuntimeDependency =
        /^\/?node_modules\/(?:sqlite3|bindings|file-uri-to-path)(?:\/|$)/.test(
          normalizedFile,
        );

      if (!isWebpackOutput && !isNodeModulesRoot && !isSqliteRuntimeDependency)
        return true;
      return /[^/\\]+\.c?js\.map$/.test(file);
    },
  },
  rebuildConfig: {},
  makers: [
    new MakerSquirrel({}),
    new MakerZIP({}, ['darwin']),
    new MakerRpm({}),
    new MakerDeb({}),
  ],
  publishers: [
    new PublisherGitHub({
      repository: {
        owner: 'NERO13254',
        name: 'pergamino',
      },
      prerelease: false,
      draft: true, // Ponlo en false si quieres que se publique directo sin ser borrador
    }),
  ],
  plugins: [
    new AutoUnpackNativesPlugin({}),
    new WebpackPlugin({
      port: 3001,
      mainConfig: './webpack.main.config.mjs',
      devServer: {
        client: false,
        hot: false,
      },
      renderer: {
        config: './webpack.renderer.config.mjs',
        entryPoints: [
          {
            html : './src/main/fornt/products/products.html',
            js : './src/main/fornt/products/products.js',
            name : 'products',
            preload : {
              js : './src/preload.js'
            }
          },
          {
            html: './src/main/fornt/printWafer/printWafer.html',
            js: './src/main/fornt/printWafer/printWafer.js',
            name : "print_wafer",
            preload : {
              js: './src/preload.js'
            }
          },
          {
            html: './src/main/fornt/printCompromisSheet/printCompromisSheet.html',
            js : './src/main/fornt/printCompromisSheet/printCompromisSheet.js',
            name : 'compromis_sheet'
            ,preload : {
              js : './src/preload.js'
            }
          },
          {
            html : './src/main/fornt/home/home.html',
            js : './src/main/fornt/home/home.js',
            name: 'main_window',
            preload: {
              js : './src/preload.js'
            }
          },
          {
            html: './src/main/fornt/cilinderList/cilinderList.html',
            js: './src/main/fornt/cilinderList/cilinderList.js',
            name: 'cilinder_list',
            preload: {
              js: './src/preload.js',
            },
          },
          {
            html: './src/main/fornt/views/newCilinder.html',
            js: './src/main/fornt/newCilinder.js',
            name: 'new_cilinder',
            preload: {
              js: './src/preload.js',
            },
          },
          {
            html: './src/main/fornt/views/typeCilinders.html',
            js: './src/main/fornt/typeCilinders/typeCilinders.js',
            name: 'type_cilinders',
            preload: {
              js: './src/preload.js',
            },
          },
          {
            html: './src/main/fornt/views/commitmentSheet.html',
            js: './src/main/fornt/commitmentSheet/commitmentSheet.js',
            name: 'print_commitment_sheet',
            preload: {
              js: './src/preload.js',
            },
          },
          {
            html: './src/main/fornt/views/printRoadMap.html',
            js: './src/main/fornt/printRoadMap/printRoadMap.js',
            name: 'print_road_map',
            preload: {
              js: './src/preload.js',
            },
          },
        ],
      },
    }),
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
