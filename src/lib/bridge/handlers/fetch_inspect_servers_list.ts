import {SimpleHandler} from './main';
import {RequestType} from './types';

const mockInspectServersResponse = {
    servers: [
        {
            version: 1758831168620,
            server_name: 'EU Server 1',
            ip: '141.95.72.122',
            plugin_port: 28016,
            game_port: 28015,
            players: 47,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198279998026',
                },
                {
                    steam_id: '76561199322857168',
                },
                {
                    steam_id: '76561199387502670',
                },
                {
                    steam_id: '76561198317290776',
                },
                {
                    steam_id: '76561199068549944',
                },
                {
                    steam_id: '76561199418149009',
                },
                {
                    steam_id: '76561198001315804',
                },
                {
                    steam_id: '76561198993336252',
                },
                {
                    steam_id: '76561198150700620',
                },
                {
                    steam_id: '76561199865752891',
                },
                {
                    steam_id: '76561198818504062',
                },
                {
                    steam_id: '76561198215625667',
                },
                {
                    steam_id: '76561199265534576',
                },
                {
                    steam_id: '76561198866808876',
                },
                {
                    steam_id: '76561199067286735',
                },
                {
                    steam_id: '76561198364574547',
                },
                {
                    steam_id: '76561198140775629',
                },
                {
                    steam_id: '76561199361874548',
                },
                {
                    steam_id: '76561199052408149',
                },
                {
                    steam_id: '76561198029956682',
                },
                {
                    steam_id: '76561199219585166',
                },
                {
                    steam_id: '76561199143270605',
                },
                {
                    steam_id: '76561198110814247',
                },
                {
                    steam_id: '76561198362048952',
                },
                {
                    steam_id: '76561198091367832',
                },
                {
                    steam_id: '76561199244108196',
                },
                {
                    steam_id: '76561198931757398',
                },
                {
                    steam_id: '76561199388072514',
                },
                {
                    steam_id: '76561198031235904',
                },
                {
                    steam_id: '76561199226171794',
                },
                {
                    steam_id: '76561198160061222',
                },
                {
                    steam_id: '76561198135849965',
                },
                {
                    steam_id: '76561198133956339',
                },
                {
                    steam_id: '76561199697546279',
                },
                {
                    steam_id: '76561198451162873',
                },
                {
                    steam_id: '76561198799598174',
                },
                {
                    steam_id: '76561199871133626',
                },
                {
                    steam_id: '76561198168091334',
                },
                {
                    steam_id: '76561199114946206',
                },
                {
                    steam_id: '76561199073172049',
                },
                {
                    steam_id: '76561198093354505',
                },
                {
                    steam_id: '76561198884933932',
                },
                {
                    steam_id: '76561198034489644',
                },
                {
                    steam_id: '76561199077384269',
                },
                {
                    steam_id: '76561198202838257',
                },
                {
                    steam_id: '76561199134864607',
                },
                {
                    steam_id: '76561198970754078',
                },
            ],
        },
        {
            version: 1758831169770,
            server_name: 'EU Server 2',
            ip: '141.95.72.122',
            plugin_port: 28021,
            game_port: 28020,
            players: 46,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561198353970551',
                },
                {
                    steam_id: '76561199034622147',
                },
                {
                    steam_id: '76561198797750088',
                },
                {
                    steam_id: '76561199171615628',
                },
                {
                    steam_id: '76561199149270724',
                },
                {
                    steam_id: '76561197973567801',
                },
                {
                    steam_id: '76561198279682612',
                },
                {
                    steam_id: '76561198279806427',
                },
                {
                    steam_id: '76561198046224480',
                },
                {
                    steam_id: '76561198399675946',
                },
                {
                    steam_id: '76561198189951143',
                },
                {
                    steam_id: '76561199794476132',
                },
                {
                    steam_id: '76561198348956476',
                },
                {
                    steam_id: '76561198262190190',
                },
                {
                    steam_id: '76561198228874008',
                },
                {
                    steam_id: '76561199636382425',
                },
                {
                    steam_id: '76561199438121814',
                },
                {
                    steam_id: '76561199388107264',
                },
                {
                    steam_id: '76561198155421988',
                },
                {
                    steam_id: '76561199031932100',
                },
                {
                    steam_id: '76561198028523461',
                },
                {
                    steam_id: '76561199493451196',
                },
                {
                    steam_id: '76561198405506781',
                },
                {
                    steam_id: '76561198071717327',
                },
                {
                    steam_id: '76561199559390356',
                },
                {
                    steam_id: '76561198386886421',
                },
                {
                    steam_id: '76561198860914929',
                },
                {
                    steam_id: '76561199004431037',
                },
                {
                    steam_id: '76561199028596529',
                },
                {
                    steam_id: '76561198949755941',
                },
                {
                    steam_id: '76561199053054361',
                },
                {
                    steam_id: '76561199554397084',
                },
                {
                    steam_id: '76561198881261778',
                },
                {
                    steam_id: '76561198856736534',
                },
                {
                    steam_id: '76561199105623351',
                },
                {
                    steam_id: '76561199526979046',
                },
                {
                    steam_id: '76561198062527783',
                },
                {
                    steam_id: '76561198860401077',
                },
                {
                    steam_id: '76561199048975616',
                },
                {
                    steam_id: '76561198374776701',
                },
                {
                    steam_id: '76561199140578002',
                },
                {
                    steam_id: '76561198001870205',
                },
                {
                    steam_id: '76561198815772759',
                },
                {
                    steam_id: '76561198419273330',
                },
                {
                    steam_id: '76561199208512927',
                },
                {
                    steam_id: '76561197998567244',
                },
            ],
        },
        {
            version: 1758831160973,
            server_name: 'EU Server 3',
            ip: '141.95.72.122',
            plugin_port: 28026,
            game_port: 28025,
            players: 36,
            max_players: 48,
            map: 'de_inferno',
            players_list: [
                {
                    steam_id: '76561198256036775',
                },
                {
                    steam_id: '76561198062360988',
                },
                {
                    steam_id: '76561199521117048',
                },
                {
                    steam_id: '76561198059392776',
                },
                {
                    steam_id: '76561198814873733',
                },
                {
                    steam_id: '76561197984168002',
                },
                {
                    steam_id: '76561199205978656',
                },
                {
                    steam_id: '76561198053251036',
                },
                {
                    steam_id: '76561198352382310',
                },
                {
                    steam_id: '76561198117108434',
                },
                {
                    steam_id: '76561199145752144',
                },
                {
                    steam_id: '76561198002091712',
                },
                {
                    steam_id: '76561198436531989',
                },
                {
                    steam_id: '76561198255097139',
                },
                {
                    steam_id: '76561199083808576',
                },
                {
                    steam_id: '76561198214567557',
                },
                {
                    steam_id: '76561199205802087',
                },
                {
                    steam_id: '76561199164159510',
                },
                {
                    steam_id: '76561199786483235',
                },
                {
                    steam_id: '76561198367072607',
                },
                {
                    steam_id: '76561198989933081',
                },
                {
                    steam_id: '76561199638317949',
                },
                {
                    steam_id: '76561199578140183',
                },
                {
                    steam_id: '76561198170065785',
                },
                {
                    steam_id: '76561198331361921',
                },
                {
                    steam_id: '76561198276335578',
                },
                {
                    steam_id: '76561198414238839',
                },
                {
                    steam_id: '76561198220786380',
                },
                {
                    steam_id: '76561198364305334',
                },
                {
                    steam_id: '76561199052760115',
                },
                {
                    steam_id: '76561199439935687',
                },
                {
                    steam_id: '76561198080216593',
                },
                {
                    steam_id: '76561198054563260',
                },
                {
                    steam_id: '76561198014710414',
                },
                {
                    steam_id: '76561199054789019',
                },
                {
                    steam_id: '76561198213496808',
                },
            ],
        },
        {
            version: 1758831168438,
            server_name: 'EU Server 4',
            ip: '141.95.72.122',
            plugin_port: 28031,
            game_port: 28030,
            players: 38,
            max_players: 48,
            map: 'de_nuke',
            players_list: [
                {
                    steam_id: '76561198286020451',
                },
                {
                    steam_id: '76561198453601388',
                },
                {
                    steam_id: '76561198954116726',
                },
                {
                    steam_id: '76561198169869337',
                },
                {
                    steam_id: '76561198008000727',
                },
                {
                    steam_id: '76561198175427693',
                },
                {
                    steam_id: '76561199001545664',
                },
                {
                    steam_id: '76561198159921161',
                },
                {
                    steam_id: '76561198371689925',
                },
                {
                    steam_id: '76561199444051475',
                },
                {
                    steam_id: '76561198123681309',
                },
                {
                    steam_id: '76561198426376439',
                },
                {
                    steam_id: '76561198929970358',
                },
                {
                    steam_id: '76561198179653599',
                },
                {
                    steam_id: '76561199225998606',
                },
                {
                    steam_id: '76561198192192253',
                },
                {
                    steam_id: '76561198117637267',
                },
                {
                    steam_id: '76561198453242447',
                },
                {
                    steam_id: '76561198098066881',
                },
                {
                    steam_id: '76561198058569038',
                },
                {
                    steam_id: '76561199296760756',
                },
                {
                    steam_id: '76561198381631462',
                },
                {
                    steam_id: '76561198210014633',
                },
                {
                    steam_id: '76561198359690294',
                },
                {
                    steam_id: '76561199853777991',
                },
                {
                    steam_id: '76561198093904427',
                },
                {
                    steam_id: '76561198957638615',
                },
                {
                    steam_id: '76561198103729852',
                },
                {
                    steam_id: '76561198160249284',
                },
                {
                    steam_id: '76561198875416863',
                },
                {
                    steam_id: '76561198102187739',
                },
                {
                    steam_id: '76561199198622082',
                },
                {
                    steam_id: '76561198263914607',
                },
                {
                    steam_id: '76561199805063520',
                },
                {
                    steam_id: '76561199013717474',
                },
                {
                    steam_id: '76561199014788477',
                },
                {
                    steam_id: '76561198441767464',
                },
                {
                    steam_id: '76561199032387176',
                },
            ],
        },
        {
            version: 1758831160636,
            server_name: 'EU Server 5',
            ip: '141.95.72.122',
            plugin_port: 28036,
            game_port: 28035,
            players: 17,
            max_players: 48,
            map: 'de_vertigo',
            players_list: [
                {
                    steam_id: '76561198837901647',
                },
                {
                    steam_id: '76561199048700779',
                },
                {
                    steam_id: '76561198064686473',
                },
                {
                    steam_id: '76561198907530732',
                },
                {
                    steam_id: '76561199047368395',
                },
                {
                    steam_id: '76561199023618504',
                },
                {
                    steam_id: '76561198165403622',
                },
                {
                    steam_id: '76561198444043750',
                },
                {
                    steam_id: '76561199132497979',
                },
                {
                    steam_id: '76561199087776096',
                },
                {
                    steam_id: '76561198271949053',
                },
                {
                    steam_id: '76561198161162634',
                },
                {
                    steam_id: '76561198250000294',
                },
                {
                    steam_id: '76561198953902432',
                },
                {
                    steam_id: '76561199096875873',
                },
                {
                    steam_id: '76561199468057104',
                },
                {
                    steam_id: '76561199625308863',
                },
            ],
        },
        {
            version: 1758831155705,
            server_name: 'EU Server 6',
            ip: '141.95.72.122',
            plugin_port: 28041,
            game_port: 28040,
            players: 8,
            max_players: 48,
            map: 'de_train',
            players_list: [
                {
                    steam_id: '76561199200988743',
                },
                {
                    steam_id: '76561198799575647',
                },
                {
                    steam_id: '76561199478764380',
                },
                {
                    steam_id: '76561199658641584',
                },
                {
                    steam_id: '76561198245954586',
                },
                {
                    steam_id: '76561198350259018',
                },
                {
                    steam_id: '76561199377483215',
                },
                {
                    steam_id: '76561198006556684',
                },
            ],
        },
        {
            version: 1758831159165,
            server_name: 'EU Server 7',
            ip: '141.95.72.122',
            plugin_port: 28046,
            game_port: 28045,
            players: 15,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198061082883',
                },
                {
                    steam_id: '76561198058280220',
                },
                {
                    steam_id: '76561198296446206',
                },
                {
                    steam_id: '76561198114335564',
                },
                {
                    steam_id: '76561199157645596',
                },
                {
                    steam_id: '76561198064458579',
                },
                {
                    steam_id: '76561198313093288',
                },
                {
                    steam_id: '76561199788708392',
                },
                {
                    steam_id: '76561197963655568',
                },
                {
                    steam_id: '76561198190620791',
                },
                {
                    steam_id: '76561198171241291',
                },
                {
                    steam_id: '76561199438406593',
                },
                {
                    steam_id: '76561198336639206',
                },
                {
                    steam_id: '76561199091079448',
                },
                {
                    steam_id: '76561198256078312',
                },
            ],
        },
        {
            version: 1758831165409,
            server_name: 'EU Server 8',
            ip: '141.95.72.122',
            plugin_port: 28051,
            game_port: 28050,
            players: 13,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561198388575751',
                },
                {
                    steam_id: '76561198343624596',
                },
                {
                    steam_id: '76561198275608720',
                },
                {
                    steam_id: '76561198220373800',
                },
                {
                    steam_id: '76561199028957468',
                },
                {
                    steam_id: '76561199001620488',
                },
                {
                    steam_id: '76561199231384292',
                },
                {
                    steam_id: '76561198867797140',
                },
                {
                    steam_id: '76561198289383018',
                },
                {
                    steam_id: '76561199699900083',
                },
                {
                    steam_id: '76561198349754197',
                },
                {
                    steam_id: '76561197998693524',
                },
                {
                    steam_id: '76561199802449100',
                },
            ],
        },
        {
            version: 1758831170161,
            server_name: 'US-East Server 1',
            ip: '51.222.11.186',
            plugin_port: 28016,
            game_port: 28015,
            players: 45,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198844526327',
                },
                {
                    steam_id: '76561198016141375',
                },
                {
                    steam_id: '76561198975293879',
                },
                {
                    steam_id: '76561198026831013',
                },
                {
                    steam_id: '76561198854661791',
                },
                {
                    steam_id: '76561199507433341',
                },
                {
                    steam_id: '76561199206672344',
                },
                {
                    steam_id: '76561199646581331',
                },
                {
                    steam_id: '76561198844857697',
                },
                {
                    steam_id: '76561197980103084',
                },
                {
                    steam_id: '76561199159902428',
                },
                {
                    steam_id: '76561198904562024',
                },
                {
                    steam_id: '76561199056894848',
                },
                {
                    steam_id: '76561199862719455',
                },
                {
                    steam_id: '76561198302504595',
                },
                {
                    steam_id: '76561198068937194',
                },
                {
                    steam_id: '76561199065521363',
                },
                {
                    steam_id: '76561199039362076',
                },
                {
                    steam_id: '76561197987417226',
                },
                {
                    steam_id: '76561199077677361',
                },
                {
                    steam_id: '76561198140326578',
                },
                {
                    steam_id: '76561198153984744',
                },
                {
                    steam_id: '76561198166847487',
                },
                {
                    steam_id: '76561198993506934',
                },
                {
                    steam_id: '76561198864794717',
                },
                {
                    steam_id: '76561198074024898',
                },
                {
                    steam_id: '76561198043835275',
                },
                {
                    steam_id: '76561198218852541',
                },
                {
                    steam_id: '76561199027540275',
                },
                {
                    steam_id: '76561198115058061',
                },
                {
                    steam_id: '76561198874265402',
                },
                {
                    steam_id: '76561199182706020',
                },
                {
                    steam_id: '76561199818414873',
                },
                {
                    steam_id: '76561198107089579',
                },
                {
                    steam_id: '76561198187740353',
                },
                {
                    steam_id: '76561198119854357',
                },
                {
                    steam_id: '76561198105519186',
                },
                {
                    steam_id: '76561198253222739',
                },
                {
                    steam_id: '76561197978377829',
                },
                {
                    steam_id: '76561198368634074',
                },
                {
                    steam_id: '76561199229928487',
                },
                {
                    steam_id: '76561198016678717',
                },
                {
                    steam_id: '76561197961017799',
                },
                {
                    steam_id: '76561198883291290',
                },
                {
                    steam_id: '76561198445587336',
                },
            ],
        },
        {
            version: 1758831157058,
            server_name: 'US-East Server 2',
            ip: '51.222.11.186',
            plugin_port: 28021,
            game_port: 28020,
            players: 27,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561198799211308',
                },
                {
                    steam_id: '76561198901091693',
                },
                {
                    steam_id: '76561198170392491',
                },
                {
                    steam_id: '76561199480523165',
                },
                {
                    steam_id: '76561198991624812',
                },
                {
                    steam_id: '76561198076326481',
                },
                {
                    steam_id: '76561199200240550',
                },
                {
                    steam_id: '76561199130450531',
                },
                {
                    steam_id: '76561198280691951',
                },
                {
                    steam_id: '76561198248643160',
                },
                {
                    steam_id: '76561199040891117',
                },
                {
                    steam_id: '76561198258161438',
                },
                {
                    steam_id: '76561198257686899',
                },
                {
                    steam_id: '76561199876924272',
                },
                {
                    steam_id: '76561198837064366',
                },
                {
                    steam_id: '76561199036260033',
                },
                {
                    steam_id: '76561198182493559',
                },
                {
                    steam_id: '76561198308328468',
                },
                {
                    steam_id: '76561198399166155',
                },
                {
                    steam_id: '76561198007093904',
                },
                {
                    steam_id: '76561199779152641',
                },
                {
                    steam_id: '76561198309469425',
                },
                {
                    steam_id: '76561198280089998',
                },
                {
                    steam_id: '76561198296984210',
                },
                {
                    steam_id: '76561198061761661',
                },
                {
                    steam_id: '76561199389277153',
                },
                {
                    steam_id: '76561198260120734',
                },
            ],
        },
        {
            version: 1758831165304,
            server_name: 'US-East Server 3',
            ip: '51.222.11.186',
            plugin_port: 28026,
            game_port: 28025,
            players: 5,
            max_players: 48,
            map: 'de_inferno',
            players_list: [
                {
                    steam_id: '76561198079500665',
                },
                {
                    steam_id: '76561198058931795',
                },
                {
                    steam_id: '76561198821017850',
                },
                {
                    steam_id: '76561198169734098',
                },
                {
                    steam_id: '76561198216671080',
                },
            ],
        },
        {
            version: 1758831169544,
            server_name: 'US-East Server 4',
            ip: '51.222.11.186',
            plugin_port: 28031,
            game_port: 28030,
            players: 18,
            max_players: 48,
            map: 'de_nuke',
            players_list: [
                {
                    steam_id: '76561199037666767',
                },
                {
                    steam_id: '76561198412727160',
                },
                {
                    steam_id: '76561198361791161',
                },
                {
                    steam_id: '76561197962701282',
                },
                {
                    steam_id: '76561198216243279',
                },
                {
                    steam_id: '76561198068382984',
                },
                {
                    steam_id: '76561198948324513',
                },
                {
                    steam_id: '76561198255293320',
                },
                {
                    steam_id: '76561198064762808',
                },
                {
                    steam_id: '76561198061685545',
                },
                {
                    steam_id: '76561198836550278',
                },
                {
                    steam_id: '76561198989641108',
                },
                {
                    steam_id: '76561198953562699',
                },
                {
                    steam_id: '76561198356237570',
                },
                {
                    steam_id: '76561198052498322',
                },
                {
                    steam_id: '76561198404533909',
                },
                {
                    steam_id: '76561199242728134',
                },
                {
                    steam_id: '76561198134811244',
                },
            ],
        },
        {
            version: 1758831158636,
            server_name: 'US-East Server 5',
            ip: '51.222.11.186',
            plugin_port: 28036,
            game_port: 28035,
            players: 6,
            max_players: 48,
            map: 'de_vertigo',
            players_list: [
                {
                    steam_id: '76561198268871699',
                },
                {
                    steam_id: '76561198082888025',
                },
                {
                    steam_id: '76561198878087748',
                },
                {
                    steam_id: '76561199128026308',
                },
                {
                    steam_id: '76561198810797162',
                },
                {
                    steam_id: '76561198986758297',
                },
            ],
        },
        {
            version: 1758831162132,
            server_name: 'US-East Server 6',
            ip: '51.222.11.186',
            plugin_port: 28041,
            game_port: 28040,
            players: 4,
            max_players: 48,
            map: 'de_train',
            players_list: [
                {
                    steam_id: '76561197976796902',
                },
                {
                    steam_id: '76561198447171199',
                },
                {
                    steam_id: '76561199040806082',
                },
                {
                    steam_id: '76561199020275607',
                },
            ],
        },
        {
            version: 1758831157117,
            server_name: 'US-East Server 7',
            ip: '51.222.11.186',
            plugin_port: 28046,
            game_port: 28045,
            players: 4,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198313571934',
                },
                {
                    steam_id: '76561199548627231',
                },
                {
                    steam_id: '76561198444015830',
                },
                {
                    steam_id: '76561198249940964',
                },
            ],
        },
        {
            version: 1758831159924,
            server_name: 'US-East Server 8',
            ip: '51.222.11.186',
            plugin_port: 28051,
            game_port: 28050,
            players: 3,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561199528297770',
                },
                {
                    steam_id: '76561198175110459',
                },
                {
                    steam_id: '76561199544260594',
                },
            ],
        },
        {
            version: 1758831165695,
            server_name: 'US-West Server 1',
            ip: '51.81.166.111',
            plugin_port: 28016,
            game_port: 28015,
            players: 14,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198842773125',
                },
                {
                    steam_id: '76561198445066194',
                },
                {
                    steam_id: '76561198254944340',
                },
                {
                    steam_id: '76561198179966455',
                },
                {
                    steam_id: '76561198148527065',
                },
                {
                    steam_id: '76561198132718856',
                },
                {
                    steam_id: '76561198198250645',
                },
                {
                    steam_id: '76561198796203008',
                },
                {
                    steam_id: '76561198805248793',
                },
                {
                    steam_id: '76561198381392627',
                },
                {
                    steam_id: '76561198168206458',
                },
                {
                    steam_id: '76561199093301365',
                },
                {
                    steam_id: '76561198101527041',
                },
                {
                    steam_id: '76561198095250370',
                },
            ],
        },
        {
            version: 1758831160691,
            server_name: 'US-West Server 2',
            ip: '51.81.166.111',
            plugin_port: 28021,
            game_port: 28020,
            players: 4,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561198205723668',
                },
                {
                    steam_id: '76561197978234185',
                },
                {
                    steam_id: '76561197974108214',
                },
                {
                    steam_id: '76561197960265778',
                },
            ],
        },
        {
            version: 1758831161050,
            server_name: 'US-West Server 3',
            ip: '51.81.166.111',
            plugin_port: 28026,
            game_port: 28025,
            players: 3,
            max_players: 48,
            map: 'de_inferno',
            players_list: [
                {
                    steam_id: '76561198950896465',
                },
                {
                    steam_id: '76561198163202541',
                },
                {
                    steam_id: '76561197964920263',
                },
            ],
        },
        {
            version: 1758831157983,
            server_name: 'US-West Server 4',
            ip: '51.81.166.111',
            plugin_port: 28031,
            game_port: 28030,
            players: 3,
            max_players: 48,
            map: 'de_nuke',
            players_list: [
                {
                    steam_id: '76561199436477266',
                },
                {
                    steam_id: '76561198276430522',
                },
                {
                    steam_id: '76561198033599426',
                },
            ],
        },
        {
            version: 1758831156162,
            server_name: 'US-West Server 5',
            ip: '51.81.166.111',
            plugin_port: 28036,
            game_port: 28035,
            players: 1,
            max_players: 48,
            map: 'de_vertigo',
            players_list: [
                {
                    steam_id: '76561199577363618',
                },
            ],
        },
        {
            version: 1758831166813,
            server_name: 'US-West Server 6',
            ip: '51.81.166.111',
            plugin_port: 28041,
            game_port: 28040,
            players: 2,
            max_players: 48,
            map: 'de_train',
            players_list: [
                {
                    steam_id: '76561198168482686',
                },
                {
                    steam_id: '76561199212740802',
                },
            ],
        },
        {
            version: 1758831167542,
            server_name: 'US-West Server 7',
            ip: '51.81.166.111',
            plugin_port: 28046,
            game_port: 28045,
            players: 4,
            max_players: 48,
            map: 'de_dust2',
            players_list: [
                {
                    steam_id: '76561198076076661',
                },
                {
                    steam_id: '76561198384133437',
                },
                {
                    steam_id: '76561198189516915',
                },
                {
                    steam_id: '76561199499853097',
                },
            ],
        },
        {
            version: 1758831165023,
            server_name: 'US-West Server 8',
            ip: '51.81.166.111',
            plugin_port: 28051,
            game_port: 28050,
            players: 2,
            max_players: 48,
            map: 'de_mirage',
            players_list: [
                {
                    steam_id: '76561198100323784',
                },
                {
                    steam_id: '76561198427957182',
                },
            ],
        },
    ],
};

export const mapsMetadata: MapMetadata[] = [
    {
        name: 'de_mirage',
        image: 'https://csfloat.com/assets/gs-map-images/mirage.png',
        title: 'Mirage',
        description: 'A sun-drenched Moroccan marketplace where danger lurks around every corner.',
    },
    {
        name: 'de_dust2',
        image: 'https://csfloat.com/assets/gs-map-images/dust2.png',
        title: 'Dust2',
        description: 'An iconic desert town with long sightlines and intense firefights.',
    },
    {
        name: 'de_inferno',
        image: 'https://csfloat.com/assets/gs-map-images/inferno.png',
        title: 'Inferno',
        description: 'A quaint Mediterranean town with tight corridors and a treacherous banana-shaped path.',
    },
    {
        name: 'de_nuke',
        image: 'https://csfloat.com/assets/gs-map-images/nuke.png',
        title: 'Nuke',
        description: 'A stark nuclear facility where battles rage across multiple levels.',
    },
    {
        name: 'de_vertigo',
        image: 'https://csfloat.com/assets/gs-map-images/vertigo.png',
        title: 'Vertigo',
        description: 'A dizzying construction site high above the city, where one wrong step means a long fall.',
    },
    {
        name: 'de_train',
        image: 'https://csfloat.com/assets/gs-map-images/train.png',
        title: 'Train',
        description: 'An industrial train yard map with complex sight-lines and tight chokepoints.',
    },
];

export interface MapMetadata {
    name: string;
    image: string;
    title: string;
    description: string;
}

export interface InspectServerInfo {
    version: number;
    server_name: string;
    ip: string;
    plugin_port: number;
    game_port: number;
    players: number;
    max_players: number;
    map: string;
    players_list: InspectPlayerInfo[];
}

type InspectPlayerInfo = {
    steam_id: string;
};

export interface FetchInspectServersInfoRequest {
    inspectSignature: string;
}

export interface FetchInspectServersInfoResponse {
    servers: InspectServerInfo[];
    error?: string;
}

export const FetchInspectServersList = new SimpleHandler<
    FetchInspectServersInfoRequest,
    FetchInspectServersInfoResponse
>(RequestType.FETCH_INSPECT_SERVERS_LIST, (_) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockInspectServersResponse);
        }, 2000);
    });

    /**
     * Uncomment once the "Access-Control-Allow-Origin" header is fixed on the server
     * @see https://github.com/csfloat/extension/issues/305
     */

    // const apiUrl = 'https://gs-api.csfloat.com/api/v1/servers';
    // return fetch(apiUrl).then((resp) => {
    //     return resp.json().then((json: FetchInspectServersInfoResponse) => {
    //         if (resp.ok) {
    //             return json;
    //         } else {
    //             throw Error(json.error || 'Failed to fetch inspect servers');
    //         }
    //     }) as Promise<FetchInspectServersInfoResponse>;
    // });
});
